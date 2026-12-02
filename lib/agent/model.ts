import { openai, type OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import type { LanguageModel } from 'ai';

/** OpenAI directly when a key is configured; otherwise Vercel AI Gateway. */
export function isModelConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY) || process.env.AGENT_ENABLED === 'true';
}

export function agentModel(): LanguageModel {
  return process.env.OPENAI_API_KEY ? openai(process.env.OPENAI_MODEL ?? 'gpt-5.6-luna') : 'anthropic/claude-haiku-4.5';
}

/** The classifier borrows the agent's provider: no separate key to forget. */
export function guardModel(): LanguageModel {
  return process.env.OPENAI_API_KEY
    ? openai(process.env.AI_GUARD_MODEL ?? process.env.OPENAI_MODEL ?? 'gpt-5.6-luna')
    : 'anthropic/claude-haiku-4.5';
}

export function guardModelName(): string {
  return process.env.OPENAI_API_KEY
    ? (process.env.AI_GUARD_MODEL ?? process.env.OPENAI_MODEL ?? 'gpt-5.6-luna')
    : 'anthropic/claude-haiku-4.5';
}

export const openaiOptions = (reasoningEffort: OpenAILanguageModelResponsesOptions['reasoningEffort']) => ({
  openai: { reasoningEffort, store: false } satisfies OpenAILanguageModelResponsesOptions,
});
