import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('NotamsResource', () => {
  describe('forAirport()', () => {
    it('returns NOTAMs for an airport', async () => {
      const results = await client.notams.forAirport('KJFK');
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.raw).toBeDefined();
      expect(results[0]?.icao).toBe('KJFK');
    });
  });
});
