import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('AircraftResource', () => {
  describe('byRegistration()', () => {
    it('looks up aircraft by registration', async () => {
      const result = await client.aircraft.byRegistration('N12345');
      expect(result.registration).toBe('N12345');
      expect(result.icao24).toBeDefined();
    });

    it('converts registration to uppercase', async () => {
      const result = await client.aircraft.byRegistration('n12345');
      expect(result.icao24).toBeDefined();
    });
  });

  describe('byIcao24()', () => {
    it('looks up aircraft by ICAO 24-bit address', async () => {
      const result = await client.aircraft.byIcao24('a0b1c2');
      expect(result.icao24).toBe('a0b1c2');
    });
  });

  describe('databaseStats()', () => {
    it('returns database statistics', async () => {
      const result = await client.aircraft.databaseStats();
      expect(typeof result.total_aircraft).toBe('number');
    });
  });
});
