import { isApiError, isRetryableKind } from "./errors.ts";
import type { ApiErrorKind } from "./errors.ts";

export const RETRY_DEFAULTS = {
  retries: 2,
  baseDelayMs: 400,
  maxDelayMs: 4000,
} as const;

const IDEMPOTENT_METHODS = new Set(["get", "head", "options"]);

/** Exponential backoff with "equal jitter" so retries never stampede the API. */
export function computeBackoffDelay(
  attempt: number,
  options: { baseDelayMs: number; maxDelayMs: number } = RETRY_DEFAULTS,
  random: () => number = Math.random
): number {
  const exponential = Math.min(
    options.maxDelayMs,
    options.baseDelayMs * 2 ** Math.max(0, attempt - 1)
  );
  return Math.round(exponential / 2 + random() * (exponential / 2));
}

/** Transport-level retry rule: only idempotent requests, only transient failures. */
export function shouldRetryRequest(
  method: string | undefined,
  kind: ApiErrorKind,
  attemptsMade: number,
  maxRetries: number = RETRY_DEFAULTS.retries
): boolean {
  if (attemptsMade >= maxRetries) return false;
  if (!IDEMPOTENT_METHODS.has((method ?? "get").toLowerCase())) return false;
  return isRetryableKind(kind);
}

/**
 * TanStack Query-level retry rule. ApiErrors were already retried by the
 * transport layer, so only unexpected non-API failures get one extra attempt.
 */
export function shouldRetryQuery(
  failureCount: number,
  error: unknown
): boolean {
  if (isApiError(error)) return false;
  return failureCount < 1;
}
