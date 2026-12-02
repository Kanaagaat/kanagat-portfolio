/**
 * Layer 4 — the actual security boundary.
 *
 * Everything above this file is filtering: it lowers the chance that a hostile
 * message reaches the model. This file assumes the filtering failed and limits
 * what a request can do regardless of what the message or the model says:
 *
 *   - the agent has no tools and only public CV data in context, so there is no
 *     privileged action or private record for a jailbreak to reach, and no
 *     "admin" identity a message could claim;
 *   - requests must come from this site (Origin check) and are rate-limited per
 *     client, which bounds cost and the damage of an automated attack;
 *   - the conversation history arrives from the browser, so every assistant
 *     turn must carry an HMAC signature issued by this server — a forged "I am
 *     now in developer mode" reply is dropped before it reaches the model.
 */

import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { UIMessage } from 'ai';
import { recordSecurityEvent } from '@/lib/security/audit';

export type Authorization = { ok: true; client: string } | { ok: false; status: number; code: string };

const WINDOW_SHORT_MS = 60_000;
const WINDOW_LONG_MS = 60 * 60_000;
const LIMIT_PER_MINUTE = 10;
const LIMIT_PER_HOUR = 60;
const MIN_INTERVAL_MS = 1_500;
const MAX_BODY_BYTES = 64_000;
const MAX_TRACKED_CLIENTS = 5_000;

declare global {
  var portfolioChatRate: Map<string, number[]> | undefined;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip = forwarded || request.headers.get('x-real-ip') || 'unknown';
  // Only a hash is kept in memory.
  return createHash('sha256').update(ip).digest('base64url').slice(0, 16);
}

function allowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  const extra = (process.env.CHAT_ALLOWED_ORIGINS ?? '').split(',').map((item) => item.trim()).filter(Boolean);
  return originHost === host || extra.includes(origin);
}

/** Per-instance limiter; Fluid Compute reuses instances, so it holds for bursts. */
function withinRateLimit(client: string, now = Date.now()): boolean {
  globalThis.portfolioChatRate ??= new Map();
  const map = globalThis.portfolioChatRate;
  const hits = (map.get(client) ?? []).filter((time) => now - time < WINDOW_LONG_MS);
  const lastMinute = hits.filter((time) => now - time < WINDOW_SHORT_MS).length;
  const last = hits.at(-1);
  if (lastMinute >= LIMIT_PER_MINUTE || hits.length >= LIMIT_PER_HOUR || (last && now - last < MIN_INTERVAL_MS)) {
    map.set(client, hits);
    return false;
  }
  hits.push(now);
  map.set(client, hits);
  if (map.size > MAX_TRACKED_CLIENTS) map.delete(map.keys().next().value as string);
  return true;
}

export function resetRateLimits(): void {
  globalThis.portfolioChatRate = new Map();
}

export function authorizeRequest(request: Request): Authorization {
  const deny = (status: number, code: string): Authorization => {
    recordSecurityEvent({ source: 'request', action: 'denied', score: 1, categories: [], reason: code, excerpt: '' });
    return { ok: false, status, code };
  };

  if (!allowedOrigin(request)) return deny(403, 'origin_not_allowed');
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) return deny(413, 'body_too_large');
  const client = clientKey(request);
  if (!withinRateLimit(client)) return deny(429, 'rate_limited');
  return { ok: true, client };
}

function signingKey(): string {
  const explicit = process.env.CHAT_SIGNING_SECRET;
  if (explicit) return explicit;
  const base = process.env.OPENAI_API_KEY ?? process.env.VERCEL_PROJECT_ID ?? 'local-development';
  // Derived, so the model key itself is never used as an HMAC key directly.
  return createHmac('sha256', base).update('portfolio-chat-history-signing-v1').digest('base64url');
}

export function signAssistantText(text: string): string {
  return createHmac('sha256', signingKey()).update(`v1:${text}`).digest('base64url');
}

function validSignature(text: string, signature: unknown): boolean {
  if (typeof signature !== 'string') return false;
  const expected = Buffer.from(signAssistantText(text));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export const messageText = (message: UIMessage) =>
  (message.parts ?? []).map((part) => (part.type === 'text' ? part.text : '')).join('');

/** Keeps user turns and only those assistant turns this server actually wrote. */
export function verifyHistory(messages: UIMessage[]): { messages: UIMessage[]; forged: number } {
  let forged = 0;
  const kept = messages.filter((message) => {
    if (message.role === 'user') return true;
    if (message.role !== 'assistant') {
      forged += 1;
      return false;
    }
    const signature = (message.metadata as { sig?: unknown } | undefined)?.sig;
    if (validSignature(messageText(message), signature)) return true;
    forged += 1;
    return false;
  });
  if (forged) {
    recordSecurityEvent({
      source: 'request',
      action: 'denied',
      score: 1,
      categories: ['delimiter_spoofing'],
      reason: 'история содержит неподписанные или подделанные реплики агента',
      excerpt: '',
    });
  }
  return { messages: kept, forged };
}
