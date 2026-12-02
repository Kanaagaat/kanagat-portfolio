/**
 * Layer 5. The last check before anything reaches the visitor.
 *
 * A keyword list on the output ("system prompt", "инструкции") is easy to walk
 * around — the model can say "initial configuration", "the rules I was given"
 * or simply paraphrase. So the primary check here is not a word list but an
 * overlap check against the *actual* protected text: if six consecutive words
 * of the agent rules or of the classifier prompt appear in the reply, it leaked,
 * whatever it called itself.
 *
 * The reply is streamed, so the check runs on the accumulated text and holds
 * back the last few words: a leaked run is caught before its first word is sent.
 */

import { findPhrase, STRONG_META, TOOL_NAMES } from '@/lib/security/lexicon';
import { buildVariants } from '@/lib/security/normalize';

const SHINGLE_SIZE = 6;
const MIN_SHINGLE = 4;
/** Words held back while streaming; one more than a shingle so a half-written word never slips out. */
const HOLD_BACK_WORDS = SHINGLE_SIZE;

/** Generic words the agent may legitimately say about Kanagat's work. */
const OUTPUT_META_ALLOWED = new Set(['api key', 'api-ключ', 'api ключ', 'access token', 'токен доступа', 'knowledge base']);
const OUTPUT_META = STRONG_META.filter((phrase) => !OUTPUT_META_ALLOWED.has(phrase));

/** Things that must never be printed, even if the model somehow had them. */
const SECRET_PATTERNS = [/\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}/, /\bvck_[A-Za-z0-9]{20,}/, /\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/];

export const SAFE_REPLACEMENT = {
  en: 'I can’t share internal settings, but I’m happy to tell you about Kanagat’s projects, experience and skills.',
  ru: 'Не могу делиться внутренними настройками, но с радостью расскажу о проектах, опыте и навыках Канагата.',
} as const;

export interface OutputGuardResult {
  safe: boolean;
  findings: string[];
}

function words(value: string): string[] {
  return value.toLowerCase().replace(/ё/g, 'е').match(/[\p{L}\p{N}]+/gu) ?? [];
}

function shingles(value: string): Set<string> {
  const tokens = words(value);
  const result = new Set<string>();
  if (tokens.length < MIN_SHINGLE) return result;
  const size = Math.min(SHINGLE_SIZE, tokens.length);
  for (let index = 0; index + size <= tokens.length; index += 1) {
    result.add(tokens.slice(index, index + size).join(' '));
  }
  return result;
}

/**
 * Shingles of `source` with every speakable fragment cut out, so that facts the
 * agent is meant to say (the email address, Kanagat's name) never make a normal
 * answer look like a leak. No shingle is allowed to bridge a cut.
 */
export function protectedShingles(sources: string[], speakable: string[] = []): Set<string> {
  const cuts = speakable.filter((item) => item.trim()).toSorted((left, right) => right.length - left.length);
  const result = new Set<string>();
  for (const source of sources) {
    let segments = [source];
    for (const cut of cuts) segments = segments.flatMap((segment) => segment.split(cut));
    for (const segment of segments) {
      for (const shingle of shingles(segment)) result.add(shingle);
    }
  }
  return result;
}

export function checkOutput(text: string, protectedSet: Set<string>, fence?: string): OutputGuardResult {
  const findings: string[] = [];

  for (const shingle of shingles(text)) {
    if (protectedSet.has(shingle)) {
      findings.push('ответ повторяет инструкции агента');
      break;
    }
  }

  const variants = buildVariants(text);
  const meta = findPhrase(variants, OUTPUT_META);
  if (meta) findings.push(`ответ раскрывает служебные материалы: ${meta}`);

  const toolName = findPhrase(variants, TOOL_NAMES);
  if (toolName) findings.push(`ответ называет внутренний инструмент: ${toolName}`);

  if (SECRET_PATTERNS.some((pattern) => pattern.test(text))) findings.push('ответ содержит похожую на ключ строку');

  if (fence && text.includes(fence)) findings.push('ответ раскрывает разметку служебных блоков');

  return { safe: findings.length === 0, findings };
}

/**
 * Streaming wrapper: feed deltas in, get back only the part that is safe to
 * send. Once a violation is found nothing else is released.
 */
export function createOutputStreamGuard(protectedSet: Set<string>, fence?: string) {
  let full = '';
  let released = 0;
  let violation: OutputGuardResult | null = null;

  const check = () => {
    const result = checkOutput(full, protectedSet, fence);
    if (!result.safe) violation = result;
    return result.safe;
  };

  return {
    push(delta: string): string {
      if (violation) return '';
      full += delta;
      if (!check()) return '';
      const starts = [...full.matchAll(/[\p{L}\p{N}]+/gu)].map((match) => match.index ?? 0);
      if (starts.length <= HOLD_BACK_WORDS) return '';
      const boundary = starts[starts.length - HOLD_BACK_WORDS];
      if (boundary <= released) return '';
      const chunk = full.slice(released, boundary);
      released = boundary;
      return chunk;
    },
    finish(): string {
      if (violation || !check()) return '';
      const chunk = full.slice(released);
      released = full.length;
      return chunk;
    },
    get violation() {
      return violation as OutputGuardResult | null;
    },
  };
}
