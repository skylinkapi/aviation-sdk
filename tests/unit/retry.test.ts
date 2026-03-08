import { describe, it, expect } from 'vitest';
import { computeBackoffDelay, resolveRetryOptions, shouldRetry } from '../../src/retry.js';

describe('computeBackoffDelay()', () => {
  it('returns a value between 0 and the capped exponential', () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      const delay = computeBackoffDelay(attempt, 500, 30_000);
      expect(delay).toBeGreaterThanOrEqual(0);
      const expectedMax = Math.min(30_000, 500 * Math.pow(2, attempt));
      expect(delay).toBeLessThanOrEqual(expectedMax + 1); // +1 for floating point
    }
  });

  it('respects maxDelay cap', () => {
    // Even at very high attempts, delay should not exceed maxDelay
    const delay = computeBackoffDelay(20, 500, 5_000);
    expect(delay).toBeLessThanOrEqual(5_000);
  });
});

describe('resolveRetryOptions()', () => {
  it('returns defaults when no options given', () => {
    const resolved = resolveRetryOptions();
    expect(resolved.maxRetries).toBe(3);
    expect(resolved.baseDelay).toBe(500);
    expect(resolved.maxDelay).toBe(30_000);
    expect(resolved.retryOn).toContain(429);
    expect(resolved.retryOn).toContain(503);
  });

  it('merges provided values over defaults', () => {
    const resolved = resolveRetryOptions({ maxRetries: 5, baseDelay: 1000 });
    expect(resolved.maxRetries).toBe(5);
    expect(resolved.baseDelay).toBe(1000);
    expect(resolved.maxDelay).toBe(30_000); // default
  });
});

describe('shouldRetry()', () => {
  const retryOn = [429, 500, 502, 503, 504];

  it('returns true for retriable status codes', () => {
    for (const status of retryOn) {
      expect(shouldRetry(status, retryOn)).toBe(true);
    }
  });

  it('returns false for non-retriable status codes', () => {
    expect(shouldRetry(400, retryOn)).toBe(false);
    expect(shouldRetry(401, retryOn)).toBe(false);
    expect(shouldRetry(404, retryOn)).toBe(false);
    expect(shouldRetry(200, retryOn)).toBe(false);
  });
});
