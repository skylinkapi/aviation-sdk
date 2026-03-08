import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('FlightStatusResource', () => {
  describe('get()', () => {
    it('retrieves flight status by flight number', async () => {
      const result = await client.flightStatus.get('UA100');
      expect(result.flight_number).toBe('UA100');
      expect(result.origin_icao).toBeDefined();
      expect(result.destination_icao).toBeDefined();
    });

    it('returns position data for airborne flights', async () => {
      const result = await client.flightStatus.get('UA100');
      expect(result.position).toBeDefined();
      expect(result.position?.coordinates.lat).toBeDefined();
    });
  });
});
