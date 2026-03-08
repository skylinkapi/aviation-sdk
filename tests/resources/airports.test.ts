import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('AirportsResource', () => {
  describe('search()', () => {
    it('searches by ICAO code', async () => {
      const result = await client.airports.search({ icao: 'KJFK' });
      expect(result.icao).toBe('KJFK');
      expect(result.name).toBeDefined();
    });

    it('searches by IATA code', async () => {
      const result = await client.airports.search({ iata: 'JFK' });
      expect(result.icao).toBeDefined();
    });
  });

  describe('searchText()', () => {
    it('returns an array of airports', async () => {
      const results = await client.airports.searchText('Kennedy');
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.icao).toBeDefined();
    });

    it('accepts optional filters', async () => {
      const results = await client.airports.searchText('JFK', { limit: 5, type: 'large_airport' });
      expect(Array.isArray(results)).toBe(true);
    });
  });

  describe('searchByLocation()', () => {
    it('returns airports near coordinates', async () => {
      const results = await client.airports.searchByLocation({
        lat: 40.63,
        lon: -73.78,
        radius: 50,
      });
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
    });
  });

  describe('searchByIp()', () => {
    it('returns airports near an IP address', async () => {
      const results = await client.airports.searchByIp({ ip: '1.2.3.4', limit: 5 });
      expect(Array.isArray(results)).toBe(true);
    });

    it('works without parameters (uses caller IP)', async () => {
      const results = await client.airports.searchByIp();
      expect(Array.isArray(results)).toBe(true);
    });
  });
});
