import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './mocks/handlers.js';

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'warn' });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
