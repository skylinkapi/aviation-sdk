import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('SchedulesResource', () => {
  describe('departures()', () => {
    it('returns scheduled departures', async () => {
      const results = await client.schedules.departures({ icao: 'KJFK' });
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.flight_number).toBeDefined();
    });
  });

  describe('arrivals()', () => {
    it('returns scheduled arrivals', async () => {
      const results = await client.schedules.arrivals({ icao: 'KJFK' });
      expect(Array.isArray(results)).toBe(true);
      expect(results[0]?.origin_icao).toBeDefined();
    });
  });
});
