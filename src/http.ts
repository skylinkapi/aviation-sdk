import ky, { type Options as KyOptions } from 'ky';
import { SkyLinkError } from './error.js';
import {
  computeBackoffDelay,
  resolveRetryOptions,
  shouldRetry,
  sleep,
  type RetryOptions,
} from './retry.js';

export const DEFAULT_BASE_URL = 'https://skylink-api.p.rapidapi.com';
export const RAPIDAPI_HOST = 'skylink-api.p.rapidapi.com';

export interface HttpClientOptions {
  apiKey: string;
  baseUrl?: string;
  timeout?: number;
  retry?: RetryOptions;
}

/**
 * Removes `undefined` values from a params object and serializes special types.
 * - Arrays become comma-separated strings (for bbox tuples, etc.)
 * - Booleans become 'true'/'false' strings
 */
export function cleanParams(
  params: Record<string, unknown>,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      result[key] = value.join(',');
    } else if (typeof value === 'boolean') {
      result[key] = value ? 'true' : 'false';
    } else {
      result[key] = String(value);
    }
  }
  return result;
}

/**
 * Thin wrapper around `ky` that adds:
 * - Automatic RapidAPI auth headers
 * - Exponential backoff retry with jitter
 * - Normalized `SkyLinkError` on failure
 */
export class HttpClient {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly timeout: number;
  private readonly retry: Required<RetryOptions>;

  constructor(opts: HttpClientOptions) {
    this.baseUrl = opts.baseUrl ?? DEFAULT_BASE_URL;
    this.timeout = opts.timeout ?? 30_000;
    this.retry = resolveRetryOptions(opts.retry);
    this.headers = {
      'x-rapidapi-key': opts.apiKey,
      'x-rapidapi-host': RAPIDAPI_HOST,
    };
  }

  /**
   * Makes a GET request to the given path with optional query params.
   * Automatically retries on transient failures.
   */
  async get<T>(path: string, params?: object): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const searchParams = params ? cleanParams(params as Record<string, unknown>) : undefined;

    const kyOptions: KyOptions = {
      headers: this.headers,
      timeout: this.timeout,
      searchParams,
      // Disable ky's built-in retry — we handle it ourselves for full control
      retry: 0,
      throwHttpErrors: false,
    };

    let lastError: SkyLinkError | undefined;

    for (let attempt = 0; attempt <= this.retry.maxRetries; attempt++) {
      if (attempt > 0) {
        const delay = computeBackoffDelay(
          attempt - 1,
          this.retry.baseDelay,
          this.retry.maxDelay,
        );
        await sleep(delay);
      }

      let response: Response;
      try {
        response = await ky.get(url, kyOptions);
      } catch (err) {
        // Network-level error (DNS failure, connection refused, timeout, etc.)
        const message =
          err instanceof Error ? err.message : 'Network request failed';
        lastError = new SkyLinkError({
          message,
          code: 'NETWORK_ERROR',
          cause: err,
        });
        // Network errors are always retried
        continue;
      }

      if (response.ok) {
        return response.json() as Promise<T>;
      }

      // Build a structured error from the failed response
      const error = await SkyLinkError.fromResponse(response);
      lastError = error;

      // Check if we should retry this status code
      if (
        attempt < this.retry.maxRetries &&
        shouldRetry(response.status, this.retry.retryOn)
      ) {
        // If the server told us how long to wait, honour it (capped at maxDelay)
        if (error.retryAfter !== undefined) {
          await sleep(Math.min(error.retryAfter * 1000, this.retry.maxDelay));
          // Reset the loop counter so we don't double-sleep
          attempt = -1; // incremented to 0 at end of loop; but we already slept
        }
        continue;
      }

      // Non-retriable error — throw immediately
      throw error;
    }

    // Exhausted all retries
    throw lastError ?? new SkyLinkError({ message: 'Request failed', code: 'NETWORK_ERROR' });
  }

  /**
   * Makes a POST request to the given path with a JSON body.
   */
  async post<T>(path: string, body?: unknown): Promise<T> {
    const url = `${this.baseUrl}${path}`;

    const kyOptions: KyOptions = {
      headers: {
        ...this.headers,
        'content-type': 'application/json',
      },
      timeout: this.timeout,
      json: body,
      retry: 0,
      throwHttpErrors: false,
    };

    let lastError: SkyLinkError | undefined;

    for (let attempt = 0; attempt <= this.retry.maxRetries; attempt++) {
      if (attempt > 0) {
        const delay = computeBackoffDelay(
          attempt - 1,
          this.retry.baseDelay,
          this.retry.maxDelay,
        );
        await sleep(delay);
      }

      let response: Response;
      try {
        response = await ky.post(url, kyOptions);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Network request failed';
        lastError = new SkyLinkError({
          message,
          code: 'NETWORK_ERROR',
          cause: err,
        });
        continue;
      }

      if (response.ok) {
        return response.json() as Promise<T>;
      }

      const error = await SkyLinkError.fromResponse(response);
      lastError = error;

      if (
        attempt < this.retry.maxRetries &&
        shouldRetry(response.status, this.retry.retryOn)
      ) {
        continue;
      }

      throw error;
    }

    throw lastError ?? new SkyLinkError({ message: 'Request failed', code: 'NETWORK_ERROR' });
  }
}
