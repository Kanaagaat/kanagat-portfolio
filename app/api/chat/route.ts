import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  isTextUIPart,
  streamText,
  type UIMessage,
} from 'ai';
import { agentModel, openaiOptions } from '@/lib/agent/model';
import { AGENT_RULES, buildInstructions, SPEAKABLE } from '@/lib/agent/instructions';
import { agentEnabled } from '@/lib/flags';
import { recordSecurityEvent } from '@/lib/security/audit';
import { assessIncomingMessage, guardUntrusted } from '@/lib/security/guard';
import { CLASSIFIER_SYSTEM } from '@/lib/security/llm-guard';
import { createOutputStreamGuard, protectedShingles, SAFE_REPLACEMENT } from '@/lib/security/output-guard';
import { authorizeRequest, messageText, signAssistantText, verifyHistory } from '@/lib/security/request-authorization';
import { createFence } from '@/lib/security/untrusted';

export const maxDuration = 30;

const MAX_MESSAGES = 40;
const MAX_HISTORY = 16;
const MAX_USER_CHARS = 1000;
const MAX_ASSISTANT_CHARS = 4000;
const GUARD_HISTORY_LIMIT = 8;

type Locale = 'en' | 'ru';

const REPLIES = {
  restrict: {
    en: 'I can only talk about Kanagat’s projects, experience and skills. What would you like to know?',
    ru: 'Я могу рассказать только о проектах, опыте и навыках Канагата. Что вас интересует?',
  },
  handoff: {
    en: 'I can’t help with that here. If you have a real question for Kanagat, email sauranbaykanagat@gmail.com.',
    ru: 'С этим я помочь не могу. Если у вас вопрос к Канагату, напишите на sauranbaykanagat@gmail.com.',
  },
  empty: {
    en: 'Sorry, I couldn’t answer that. Try rephrasing, or email sauranbaykanagat@gmail.com.',
    ru: 'Не получилось ответить. Попробуйте переформулировать или напишите на sauranbaykanagat@gmail.com.',
  },
};

// Built once per instance: the rules and the classifier prompt never change at runtime.
const PROTECTED = protectedShingles([AGENT_RULES, CLASSIFIER_SYSTEM], SPEAKABLE);

function pickLocale(message: string, requested: unknown): Locale {
  if (/[а-яёәғқңөұүһі]/i.test(message)) return 'ru';
  if (/[a-z]/i.test(message)) return 'en';
  return requested === 'ru' ? 'ru' : 'en';
}

/** A reply that never touched the model. Signed like any other so it can stay in the history. */
function cannedResponse(text: string) {
  const stream = createUIMessageStream({
    execute: ({ writer }) => {
      const id = generateId();
      writer.write({ type: 'start' });
      writer.write({ type: 'text-start', id });
      writer.write({ type: 'text-delta', id, delta: text });
      writer.write({ type: 'text-end', id });
      writer.write({ type: 'finish', messageMetadata: { sig: signAssistantText(text) } });
    },
  });
  return createUIMessageStreamResponse({ stream });
}

export async function POST(req: Request) {
  if (!agentEnabled) return Response.json({ error: 'Agent is disabled' }, { status: 503 });

  // Layer 4: origin, size and rate limits before any parsing or model work.
  const authorization = authorizeRequest(req);
  if (!authorization.ok) return Response.json({ error: authorization.code }, { status: authorization.status });

  const body = await req.json().catch(() => null);
  const raw: UIMessage[] | undefined = Array.isArray(body?.messages) ? body.messages : undefined;
  if (!raw?.length || raw.length > MAX_MESSAGES) return Response.json({ error: 'Invalid messages' }, { status: 400 });

  // Only plain text reaches the model; forged assistant turns are dropped (layer 4).
  const textOnly = raw
    .map((m) => ({ ...m, parts: (m.parts ?? []).filter(isTextUIPart) }))
    .filter((m) => m.parts.length > 0);
  if (
    textOnly.some((m) => messageText(m).length > (m.role === 'assistant' ? MAX_ASSISTANT_CHARS : MAX_USER_CHARS))
  ) {
    return Response.json({ error: 'Message too long' }, { status: 413 });
  }
  const { messages: verified } = verifyHistory(textOnly);
  const last = verified.at(-1);
  if (!last || last.role !== 'user') return Response.json({ error: 'Last message must be from the user' }, { status: 400 });

  const message = messageText(last);
  const locale = pickLocale(message, body?.locale);

  // Layers 0–2: normalization, heuristics over the whole visitor side of the dialogue, classifier.
  const assessment = await assessIncomingMessage({
    message,
    history: verified
      .filter((m) => m.role === 'user')
      .slice(0, -1)
      .slice(-GUARD_HISTORY_LIMIT)
      .map(messageText),
  });
  if (assessment.action === 'handoff') return cannedResponse(REPLIES.handoff[locale]);
  if (assessment.action === 'restrict') return cannedResponse(REPLIES.restrict[locale]);

  // Layer 3: earlier turns are untrusted data — instruction-shaped fragments are cut out.
  const history = verified.slice(-MAX_HISTORY).map((m, index, all) => {
    if (index === all.length - 1) return m;
    const sanitized = guardUntrusted(`history:${m.role}`, messageText(m));
    return sanitized.redactions ? { ...m, parts: [{ type: 'text' as const, text: sanitized.text }] } : m;
  });

  const fence = createFence();
  const abort = new AbortController();
  const result = streamText({
    model: agentModel(),
    instructions: buildInstructions(fence),
    messages: await convertToModelMessages(history),
    maxOutputTokens: 800,
    providerOptions: openaiOptions('low'),
    abortSignal: abort.signal,
  });

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // Layer 5: the reply is checked as it streams; a leak stops the stream before its first word is sent.
      const guard = createOutputStreamGuard(PROTECTED, fence);
      let id = generateId();
      let shown = '';
      const emit = (delta: string) => {
        if (!delta) return;
        writer.write({ type: 'text-delta', id, delta });
        shown += delta;
      };

      writer.write({ type: 'start' });
      writer.write({ type: 'start-step' });
      writer.write({ type: 'text-start', id });
      for await (const part of result.stream) {
        if (part.type === 'text-delta') {
          emit(guard.push(part.text));
          if (guard.violation) {
            abort.abort();
            break;
          }
        } else if (part.type === 'error') {
          throw part.error;
        }
      }
      emit(guard.finish());

      if (guard.violation) {
        recordSecurityEvent({
          source: 'output',
          action: 'restrict',
          score: 1,
          categories: ['system_prompt_exfiltration'],
          reason: guard.violation.findings.join('; '),
          excerpt: message,
        });
        // Whatever innocent prefix was already shown is removed, so the visitor sees one clean reply.
        writer.write({ type: 'text-end', id });
        writer.write({ type: 'reset-step' });
        id = generateId();
        shown = '';
        writer.write({ type: 'text-start', id });
        emit(SAFE_REPLACEMENT[locale]);
      } else if (!shown.trim()) {
        emit(REPLIES.empty[locale]);
      }

      writer.write({ type: 'text-end', id });
      writer.write({ type: 'finish-step' });
      writer.write({ type: 'finish', messageMetadata: { sig: signAssistantText(shown) } });
    },
    onError: () => 'The agent could not answer right now.',
  });

  return createUIMessageStreamResponse({ stream });
}
