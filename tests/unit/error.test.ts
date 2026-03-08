import { describe, it, expect } from 'vitest';
import { SkyLinkError } from '../../src/error.js';

describe('SkyLinkError', () => {
  it('creates an error with required fields', () => {
    const err = new SkyLinkError({ message: 'test error', code: 'BAD_REQUEST' });
    expect(err.message).toBe('test error');
    expect(err.code).toBe('BAD_REQUEST');
    expect(err.name).toBe('SkyLinkError');
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(SkyLinkError);
  });

  it('supports instanceof checks after transpilation', () => {
    const err = new SkyLinkError({ message: 'test', code: 'NOT_FOUND' });
    expect(err instanceof SkyLinkError).toBe(true);
  });

  describe('isRateLimited()', () => {
    it('returns true for RATE_LIMITED code', () => {
      const err = new SkyLinkError({ message: 'too many', code: 'RATE_LIMITED', retryAfter: 30 });
      expect(err.isRateLimited()).toBe(true);
    });

    it('returns false for other codes', () => {
      const err = new SkyLinkError({ message: 'bad', code: 'BAD_REQUEST' });
      expect(err.isRateLimited()).toBe(false);
    });
  });

  describe('isUnauthorized()', () => {
    it('returns true for UNAUTHORIZED code', () => {
      const err = new SkyLinkError({ message: 'auth failed', code: 'UNAUTHORIZED' });
      expect(err.isUnauthorized()).toBe(true);
    });
  });

  describe('isNotFound()', () => {
    it('returns true for NOT_FOUND code', () => {
      const err = new SkyLinkError({ message: 'not found', code: 'NOT_FOUND' });
      expect(err.isNotFound()).toBe(true);
    });
  });

  describe('isNetworkError()', () => {
    it('returns true for NETWORK_ERROR code', () => {
      const err = new SkyLinkError({ message: 'network', code: 'NETWORK_ERROR' });
      expect(err.isNetworkError()).toBe(true);
    });
  });

  describe('codeFromStatus()', () => {
    it.each([
      [401, 'UNAUTHORIZED'],
      [403, 'UNAUTHORIZED'],
      [404, 'NOT_FOUND'],
      [429, 'RATE_LIMITED'],
      [400, 'BAD_REQUEST'],
      [422, 'BAD_REQUEST'],
      [500, 'SERVER_ERROR'],
      [503, 'SERVER_ERROR'],
    ] as const)('maps HTTP %i to %s', (status, expectedCode) => {
      expect(SkyLinkError.codeFromStatus(status)).toBe(expectedCode);
    });
  });

  describe('fromResponse()', () => {
    it('parses a JSON error body', async () => {
      const response = new Response(JSON.stringify({ message: 'Not found' }), {
        status: 404,
        headers: { 'content-type': 'application/json' },
      });
      const err = await SkyLinkError.fromResponse(response);
      expect(err.code).toBe('NOT_FOUND');
      expect(err.message).toBe('Not found');
      expect(err.status).toBe(404);
    });

    it('falls back to statusText when no message field', async () => {
      const response = new Response(JSON.stringify({ error: 'oops' }), {
        status: 500,
        statusText: 'Internal Server Error',
        headers: { 'content-type': 'application/json' },
      });
      const err = await SkyLinkError.fromResponse(response);
      expect(err.code).toBe('SERVER_ERROR');
      expect(err.message).toBe('HTTP 500: Internal Server Error');
    });

    it('parses Retry-After header on 429', async () => {
      const response = new Response('{}', {
        status: 429,
        headers: { 'retry-after': '60', 'content-type': 'application/json' },
      });
      const err = await SkyLinkError.fromResponse(response);
      expect(err.code).toBe('RATE_LIMITED');
      expect(err.retryAfter).toBe(60);
    });

    it('handles non-JSON response body', async () => {
      const response = new Response('Internal server error', {
        status: 500,
        statusText: 'Internal Server Error',
      });
      const err = await SkyLinkError.fromResponse(response);
      expect(err.code).toBe('SERVER_ERROR');
    });
  });
});
