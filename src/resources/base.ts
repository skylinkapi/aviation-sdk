import type { HttpClient } from '../http.js';

/**
 * Abstract base class for all resource classes.
 * Provides access to the shared `HttpClient` instance.
 */
export abstract class BaseResource {
  constructor(protected readonly http: HttpClient) {}
}
