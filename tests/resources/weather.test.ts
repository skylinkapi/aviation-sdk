import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('WeatherResource', () => {
  describe('metar()', () => {
    it('returns a METAR for a valid ICAO code', async () => {
      const result = await client.weather.metar('KJFK');
      expect(result.station).toBe('KJFK');
      expect(typeof result.raw).toBe('string');
    });

    it('converts ICAO code to uppercase', async () => {
      const result = await client.weather.metar('kjfk');
      expect(result.station).toBe('KJFK');
    });

    it('accepts optional parsed option', async () => {
      const result = await client.weather.metar('KJFK', { parsed: true });
      expect(result).toBeDefined();
    });
  });

  describe('taf()', () => {
    it('returns a TAF for a valid ICAO code', async () => {
      const result = await client.weather.taf('KJFK');
      expect(result.station).toBe('KJFK');
      expect(typeof result.raw).toBe('string');
      expect(Array.isArray(result.forecast)).toBe(true);
    });
  });

  describe('windsAloft()', () => {
    it('returns winds aloft data', async () => {
      const result = await client.weather.windsAloft('KJFK');
      expect(result.station).toBe('KJFK');
      expect(Array.isArray(result.levels)).toBe(true);
      expect(result.levels.length).toBeGreaterThan(0);
    });
  });

  describe('pireps()', () => {
    it('returns an array of PIREPs', async () => {
      const result = await client.weather.pireps('KJFK');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      expect(result[0]?.raw).toBeDefined();
    });
  });

  describe('airSigmet()', () => {
    it('returns an array of AIRMETs/SIGMETs', async () => {
      const result = await client.weather.airSigmet('KJFK');
      expect(Array.isArray(result)).toBe(true);
      expect(result[0]?.type).toBe('AIRMET');
    });
  });
});
