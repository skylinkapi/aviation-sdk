/**
 * Configuration for the retry behavior.
 */
export interface RetryOptions {
  /** Maximum number of retry attempts. Defaults to 3. */
  maxRetries?: number;
  /** Base delay in milliseconds between retries. Defaults to 500. */
  baseDelay?: number;
  /** Maximum delay in milliseconds between retries. Defaults to 30_000. */
  maxDelay?: number;
  /** HTTP status codes that should trigger a retry. Defaults to [429, 500, 502, 503, 504]. */
  retryOn?: number[];
}

const DEFAULT_RETRY_ON = [429, 500, 502, 503, 504];

/**
 * Computes the delay (ms) for a given attempt using exponential backoff with
 * full jitter: `random(0, min(maxDelay, baseDelay * 2^attempt))`.
 *
 * @param attempt - Zero-indexed attempt number (0 = first retry)
 * @param baseDelay - Base delay in milliseconds
 * @param maxDelay - Maximum delay in milliseconds
 * @returns Delay in milliseconds
 */
export function computeBackoffDelay(attempt: number, baseDelay: number, maxDelay: number): number {
  const exponential = baseDelay * Math.pow(2, attempt);
  const capped = Math.min(maxDelay, exponential);
  // Full jitter: random value in [0, capped]
  return Math.random() * capped;
}

/**
 * Resolves the full retry configuration, filling in defaults.
 * @internal
 */
export function resolveRetryOptions(opts?: RetryOptions): Required<RetryOptions> {
  return {
    maxRetries: opts?.maxRetries ?? 3,
    baseDelay: opts?.baseDelay ?? 500,
    maxDelay: opts?.maxDelay ?? 30_000,
    retryOn: opts?.retryOn ?? DEFAULT_RETRY_ON,
  };
}

/**
 * Returns `true` if the given HTTP status code should trigger a retry.
 */
export function shouldRetry(status: number, retryOn: number[]): boolean {
  return retryOn.includes(status);
}

/**
 * Sleeps for the given number of milliseconds.
 * @internal
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
