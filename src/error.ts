/**
 * Error codes returned by the SkyLink SDK.
 */
export type SkyLinkErrorCode =
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'RATE_LIMITED'
  | 'BAD_REQUEST'
  | 'SERVER_ERROR'
  | 'NETWORK_ERROR';

/**
 * Structured error thrown by the SkyLink SDK for all API and network failures.
 */
export class SkyLinkError extends Error {
  /** Machine-readable error code. */
  readonly code: SkyLinkErrorCode;
  /** HTTP status code, if available. */
  readonly status: number | undefined;
  /** Raw response body from the API, if available. */
  readonly body: unknown;
  /**
   * Seconds to wait before retrying (from the `Retry-After` header on 429 responses).
   * Only set when `isRateLimited()` returns `true`.
   */
  readonly retryAfter: number | undefined;

  constructor(opts: {
    message: string;
    code: SkyLinkErrorCode;
    status?: number;
    body?: unknown;
    retryAfter?: number;
    cause?: unknown;
  }) {
    super(opts.message, { cause: opts.cause });
    this.name = 'SkyLinkError';
    this.code = opts.code;
    this.status = opts.status;
    this.body = opts.body;
    this.retryAfter = opts.retryAfter;

    // Restore prototype chain for instanceof checks in transpiled environments
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Returns `true` if this error was caused by a 429 rate-limit response. */
  isRateLimited(): this is this & { retryAfter: number | undefined } {
    return this.code === 'RATE_LIMITED';
  }

  /** Returns `true` if this error was caused by a 401/403 authentication failure. */
  isUnauthorized(): boolean {
    return this.code === 'UNAUTHORIZED';
  }

  /** Returns `true` if the requested resource was not found (404). */
  isNotFound(): boolean {
    return this.code === 'NOT_FOUND';
  }

  /** Returns `true` if there was a network-level failure (no HTTP response). */
  isNetworkError(): boolean {
    return this.code === 'NETWORK_ERROR';
  }

  /**
   * Maps an HTTP status code to a `SkyLinkErrorCode`.
   * @internal
   */
  static codeFromStatus(status: number): SkyLinkErrorCode {
    if (status === 401 || status === 403) return 'UNAUTHORIZED';
    if (status === 404) return 'NOT_FOUND';
    if (status === 429) return 'RATE_LIMITED';
    if (status >= 400 && status < 500) return 'BAD_REQUEST';
    return 'SERVER_ERROR';
  }

  /**
   * Creates a `SkyLinkError` from an HTTP response.
   * @internal
   */
  static async fromResponse(response: Response): Promise<SkyLinkError> {
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      body = await response.text().catch(() => null);
    }

    const status = response.status;
    const code = SkyLinkError.codeFromStatus(status);

    let retryAfter: number | undefined;
    if (code === 'RATE_LIMITED') {
      const header = response.headers.get('retry-after');
      if (header !== null) {
        const parsed = parseInt(header, 10);
        if (!isNaN(parsed)) retryAfter = parsed;
      }
    }

    const bodyMessage =
      typeof body === 'object' && body !== null && 'message' in body
        ? (body as { message?: unknown })['message']
        : undefined;
    const message =
      typeof bodyMessage === 'string'
        ? bodyMessage
        : `HTTP ${status}: ${response.statusText}`;

    return new SkyLinkError({
      message,
      code,
      status,
      body,
      ...(retryAfter !== undefined && { retryAfter }),
    });
  }
}
