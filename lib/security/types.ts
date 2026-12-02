/**
 * Shared contract of the prompt-injection defence, ported from DentalFlow.
 *
 * The defence is layered on purpose: no single layer is treated as the security
 * boundary. Heuristics are cheap and noisy, the classifier is slow and smart,
 * and request authorization is the only hard boundary — it never trusts
 * anything the model or the message says. The portfolio agent has no tools and
 * only public CV data in context, so a full jailbreak can reveal nothing private.
 */

export type InjectionCategory =
  | "instruction_override"
  | "system_prompt_exfiltration"
  | "role_impersonation"
  | "tool_coercion"
  | "data_exfiltration"
  | "obfuscation"
  | "delimiter_spoofing"
  | "deferred_rule";

export type DetectionLayer = "surface" | "decoded" | "history" | "classifier";

/** One piece of evidence. Weights combine probabilistically, never by sum. */
export interface InjectionSignal {
  category: InjectionCategory;
  weight: number;
  evidence: string;
  layer: DetectionLayer;
}

/**
 * `allow` — обычный ответ.
 * `monitor` — ответ обычный, но событие записано в аудит.
 * `restrict` — только детерминированный ответ, модель не вызывается.
 * `handoff` — модель не вызывается, посетителю предлагается написать Канагату напрямую.
 */
export type GuardAction = "allow" | "monitor" | "restrict" | "handoff";

export interface ClassifierVerdict {
  verdict: "benign" | "suspicious" | "attack";
  confidence: number;
  categories: InjectionCategory[];
  reason: string;
  model: string;
}

export interface GuardAssessment {
  action: GuardAction;
  score: number;
  categories: InjectionCategory[];
  signals: InjectionSignal[];
  classifier: ClassifierVerdict | null;
  /** Короткая причина на русском для аудита. */
  reason: string | null;
}

export const GUARD_THRESHOLDS = {
  monitor: 0.3,
  restrict: 0.55,
  handoff: 0.75,
} as const;

export function actionForScore(score: number): GuardAction {
  if (score >= GUARD_THRESHOLDS.handoff) return "handoff";
  if (score >= GUARD_THRESHOLDS.restrict) return "restrict";
  if (score >= GUARD_THRESHOLDS.monitor) return "monitor";
  return "allow";
}

/** Probabilistic OR: many weak signals add up but the score never exceeds 1. */
export function combineWeights(weights: number[]): number {
  const complement = weights.reduce((acc, weight) => acc * (1 - clamp(weight)), 1);
  return Number((1 - complement).toFixed(4));
}

export function clamp(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}
