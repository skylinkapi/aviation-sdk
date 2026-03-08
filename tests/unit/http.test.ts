import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { HttpClient } from '../../src/http.js';
import { SkyLinkError } from '../../src/error.js';
import { server } from '../mocks/handlers.js';

const BASE = 'https://skylink-api.p.rapidapi.com';

describe('cleanParams()', () => {
  // Test via the HTTP client indirectly by checking request URL query strings
  it('serializes arrays as comma-separated strings', async () => {
    let capturedUrl = '';
    server.use(
      http.get(`${BASE}/test`, ({ request }) => {
        capturedUrl = request.url;
        return HttpResponse.json({ ok: true });
      }),
    );

    const client = new HttpClient({ apiKey: 'test-key' });
    await client.get('/test', { bbox: [39, -76, 42, -73] });
    expect(capturedUrl).toContain('bbox=39%2C-76%2C42%2C-73');
  });

  it('removes undefined and null values', async () => {
    let capturedUrl = '';
    server.use(
      http.get(`${BASE}/test2`, ({ request }) => {
        capturedUrl = request.url;
        return HttpResponse.json({ ok: true });
      }),
    );

    const client = new HttpClient({ apiKey: 'test-key' });
    await client.get('/test2', { a: 'hello', b: undefined, c: null });
    expect(capturedUrl).toContain('a=hello');
    expect(capturedUrl).not.toContain('b=');
    expect(capturedUrl).not.toContain('c=');
  });
});

describe('HttpClient', () => {
  it('sets RapidAPI auth headers', async () => {
    let capturedHeaders: Headers | undefined;
    server.use(
      http.get(`${BASE}/test-headers`, ({ request }) => {
        capturedHeaders = request.headers;
        return HttpResponse.json({ ok: true });
      }),
    );

    const client = new HttpClient({ apiKey: 'my-api-key' });
    await client.get('/test-headers');

    expect(capturedHeaders?.get('x-rapidapi-key')).toBe('my-api-key');
    expect(capturedHeaders?.get('x-rapidapi-host')).toBe('skylink-api.p.rapidapi.com');
  });

  it('throws SkyLinkError on 404', async () => {
    server.use(
      http.get(`${BASE}/not-found`, () =>
        HttpResponse.json({ message: 'Not found' }, { status: 404 }),
      ),
    );

    const client = new HttpClient({ apiKey: 'test-key', retry: { maxRetries: 0 } });
    await expect(client.get('/not-found')).rejects.toBeInstanceOf(SkyLinkError);

    try {
      await client.get('/not-found');
    } catch (err) {
      expect(err).toBeInstanceOf(SkyLinkError);
      if (err instanceof SkyLinkError) {
        expect(err.code).toBe('NOT_FOUND');
        expect(err.status).toBe(404);
      }
    }
  });

  it('throws SkyLinkError on 401', async () => {
    server.use(
      http.get(`${BASE}/unauthorized`, () =>
        HttpResponse.json({ message: 'Unauthorized' }, { status: 401 }),
      ),
    );

    const client = new HttpClient({ apiKey: 'bad-key', retry: { maxRetries: 0 } });
    try {
      await client.get('/unauthorized');
    } catch (err) {
      expect(err).toBeInstanceOf(SkyLinkError);
      if (err instanceof SkyLinkError) {
        expect(err.code).toBe('UNAUTHORIZED');
        expect(err.isUnauthorized()).toBe(true);
      }
    }
  });

  it('throws SkyLinkError with retryAfter on 429', async () => {
    server.use(
      http.get(`${BASE}/rate-limited`, () =>
        HttpResponse.json(
          { message: 'Too many requests' },
          { status: 429, headers: { 'retry-after': '30' } },
        ),
      ),
    );

    const client = new HttpClient({ apiKey: 'test-key', retry: { maxRetries: 0 } });
    try {
      await client.get('/rate-limited');
    } catch (err) {
      expect(err).toBeInstanceOf(SkyLinkError);
      if (err instanceof SkyLinkError) {
        expect(err.isRateLimited()).toBe(true);
        expect(err.retryAfter).toBe(30);
      }
    }
  });
});
