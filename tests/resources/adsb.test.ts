import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('AdsbResource', () => {
  describe('aircraft()', () => {
    it('returns all tracked aircraft without filters', async () => {
      const results = await client.adsb.aircraft();
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.icao24).toBeDefined();
    });

    it('accepts bbox filter', async () => {
      const results = await client.adsb.aircraft({ bbox: [39, -76, 42, -73] });
      expect(Array.isArray(results)).toBe(true);
    });

    it('accepts lat/lon/radius filter', async () => {
      const results = await client.adsb.aircraft({ lat: 40.71, lon: -74.0, radius: 100 });
      expect(Array.isArray(results)).toBe(true);
    });
  });

  describe('statistics()', () => {
    it('returns ADS-B statistics', async () => {
      const result = await client.adsb.statistics();
      expect(typeof result.aircraft_total).toBe('number');
      expect(result.aircraft_total).toBeGreaterThan(0);
    });
  });

  describe('health()', () => {
    it('returns ADS-B health status', async () => {
      const result = await client.adsb.health();
      expect(typeof result.healthy).toBe('boolean');
      expect(result.healthy).toBe(true);
    });
  });
});
