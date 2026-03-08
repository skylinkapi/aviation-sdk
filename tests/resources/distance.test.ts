import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('DistanceResource', () => {
  describe('calculate()', () => {
    it('calculates distance between two airports by ICAO', async () => {
      const result = await client.distance.calculate({
        from_icao: 'KJFK',
        to_icao: 'EGLL',
      });
      expect(result.distance_nm).toBeGreaterThan(0);
      expect(result.origin.icao).toBe('KJFK');
      expect(result.destination.icao).toBe('EGLL');
    });

    it('calculates distance by coordinates', async () => {
      const result = await client.distance.calculate({
        from_lat: 40.63,
        from_lon: -73.78,
        to_lat: 51.47,
        to_lon: -0.46,
      });
      expect(result.distance_nm).toBeGreaterThan(0);
    });

    it('accepts unit parameter', async () => {
      const result = await client.distance.calculate({
        from_icao: 'KJFK',
        to_icao: 'EGLL',
        unit: 'km',
      });
      expect(result.distance_nm).toBeGreaterThan(0);
    });
  });
});
