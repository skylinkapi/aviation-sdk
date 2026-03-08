import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('BriefingResource', () => {
  describe('flight()', () => {
    it('returns a comprehensive flight briefing', async () => {
      const result = await client.briefing.flight({
        origin: 'KJFK',
        destination: 'EGLL',
      });
      expect(result.origin.icao).toBe('KJFK');
      expect(result.destination.icao).toBe('EGLL');
      expect(result.distance_nm).toBeDefined();
    });

    it('includes METARs for origin and destination', async () => {
      const result = await client.briefing.flight({
        origin: 'KJFK',
        destination: 'EGLL',
      });
      expect(result.origin.metar).toBeDefined();
      expect(result.destination.metar).toBeDefined();
    });

    it('accepts optional content flags and format', async () => {
      const result = await client.briefing.flight({
        origin: 'KJFK',
        destination: 'EGLL',
        include_weather: true,
        include_notams: true,
        include_pireps: true,
        format: 'json',
      });
      expect(result.origin.icao).toBe('KJFK');
    });
  });
});
