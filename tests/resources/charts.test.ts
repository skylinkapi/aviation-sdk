import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('ChartsResource', () => {
  describe('sources()', () => {
    it('returns an array of chart sources', async () => {
      const results = await client.charts.sources();
      expect(Array.isArray(results)).toBe(true);
      expect(results[0]?.source_id).toBeDefined();
      expect(results[0]?.name).toBeDefined();
    });
  });

  describe('forAirport()', () => {
    it('returns charts grouped by category', async () => {
      const result = await client.charts.forAirport('KJFK');
      expect(result.icao_code).toBe('KJFK');
      expect(result.charts).toBeDefined();
      expect(typeof result.charts).toBe('object');
    });

    it('converts ICAO to uppercase', async () => {
      const result = await client.charts.forAirport('kjfk');
      expect(result.icao_code).toBe('KJFK');
    });
  });

  describe('byCategory()', () => {
    it('returns charts for a specific category', async () => {
      const result = await client.charts.byCategory('KJFK', 'APP');
      expect(result.icao_code).toBe('KJFK');
      expect(result.charts).toBeDefined();
    });

    it('accepts GEN category', async () => {
      const result = await client.charts.byCategory('KJFK', 'GEN');
      expect(result.charts).toBeDefined();
    });
  });
});
