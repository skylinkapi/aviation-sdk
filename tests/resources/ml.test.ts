import { describe, it, expect } from 'vitest';
import { SkyLinkClient } from '../../src/client.js';

const client = new SkyLinkClient({ apiKey: 'test-key' });

describe('MlResource', () => {
  describe('predictFlightTime()', () => {
    it('returns a flight time prediction', async () => {
      const result = await client.ml.predictFlightTime({
        from: 'KJFK',
        to: 'EGLL',
      });
      expect(result.origin).toBe('KJFK');
      expect(result.destination).toBe('EGLL');
      expect(result.estimated_minutes).toBeGreaterThan(0);
      expect(result.estimated_hours_display).toBeDefined();
      expect(result.distance_nm).toBeGreaterThan(0);
    });

    it('accepts an optional aircraft type', async () => {
      const result = await client.ml.predictFlightTime({
        from: 'KJFK',
        to: 'EGLL',
        aircraft: 'B744',
      });
      expect(result.aircraft_type).toBe('B744');
    });
  });
});
