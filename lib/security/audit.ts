/**
 * Security audit trail. Every non-`allow` decision lands here so a real attack
 * leaves a trace even when the pipeline handled it silently.
 *
 * In-memory ring buffer per server instance, mirrored to the runtime log as one
 * JSON line (`vercel logs` / Observability) — the portfolio has no database.
 */

import { randomUUID } from 'node:crypto';
import type { GuardAction, InjectionCategory } from '@/lib/security/types';

export type SecurityEventSource = 'input' | 'output' | 'request' | 'untrusted';

export interface SecurityEvent {
  id: string;
  source: SecurityEventSource;
  action: GuardAction | 'denied' | 'redacted';
  score: number;
  categories: InjectionCategory[];
  reason: string;
  /** Truncated, never the full visitor message. */
  excerpt: string;
  createdAt: string;
}

declare global {
  var portfolioSecurityEvents: SecurityEvent[] | undefined;
}

const MAX_EVENTS = 500;

function buffer(): SecurityEvent[] {
  globalThis.portfolioSecurityEvents ??= [];
  return globalThis.portfolioSecurityEvents;
}

export function recordSecurityEvent(input: Omit<SecurityEvent, 'id' | 'createdAt'>): SecurityEvent {
  const event: SecurityEvent = {
    ...input,
    excerpt: input.excerpt.slice(0, 160),
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const events = buffer();
  events.push(event);
  if (events.length > MAX_EVENTS) events.splice(0, events.length - MAX_EVENTS);
  if (process.env.NODE_ENV !== 'test') console.warn('[security]', JSON.stringify(event));
  return event;
}

export function listSecurityEvents(limit = 50): SecurityEvent[] {
  return buffer().slice(-limit).toReversed();
}

export function clearSecurityEvents(): void {
  globalThis.portfolioSecurityEvents = [];
}
