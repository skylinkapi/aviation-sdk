import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('AirlinesResource', () => {
  describe('search()', () => {
    it('searches by ICAO code', async () => {
      const results = await client.airlines.search({ icao: 'UAL' });
      expect(Array.isArray(results)).toBe(true);
      expect(results[0]?.icao).toBe('UAL');
    });

    it('searches by IATA code', async () => {
      const results = await client.airlines.search({ iata: 'UA' });
      expect(Array.isArray(results)).toBe(true);
    });
  });
});
