import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('DelaysResource', () => {
  describe('faaDelays()', () => {
    it('returns all active FAA delays', async () => {
      const results = await client.delays.faaDelays();
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.type).toBeDefined();
    });
  });

  describe('faaDelaysForAirport()', () => {
    it('returns FAA delays for a specific airport', async () => {
      const results = await client.delays.faaDelaysForAirport('KJFK');
      expect(Array.isArray(results)).toBe(true);
      expect(results[0]?.icao).toBe('KJFK');
    });
  });
});
