import { BaseResource } from './base.js';
import type { AircraftResponse, AdsbStatistics, AdsbHealth, AdsbAircraftOptions } from '../types/index.js';

/**
 * ADS-B resource — real-time aircraft tracking, statistics, and service health.
 */
export class AdsbResource extends BaseResource {
  /**
   * Retrieves a list of aircraft currently tracked via ADS-B.
   *
   * Supports filtering by bounding box, radius, callsign, or ICAO address.
   *
   * @example
   * // By bounding box
   * await client.adsb.aircraft({ bbox: [39, -76, 42, -73] });
   * // By lat/lon radius
   * await client.adsb.aircraft({ lat: 40.71, lon: -74.00, radius: 100 });
   */
  async aircraft(opts?: AdsbAircraftOptions): Promise<AircraftResponse[]> {
    if (!opts) {
      return this.http.get<AircraftResponse[]>('/adsb/aircraft');
    }

    const { bbox, ...rest } = opts;
    const params: Record<string, unknown> = { ...rest };
    if (bbox !== undefined) {
      // Serialize bbox tuple as a single comma-separated string
      params['bbox'] = bbox;
    }
    return this.http.get<AircraftResponse[]>('/adsb/aircraft', params);
  }

  /**
   * Retrieves current ADS-B feed statistics.
   */
  async statistics(): Promise<AdsbStatistics> {
    return this.http.get<AdsbStatistics>('/adsb/aircraft/statistics');
  }

  /**
   * Retrieves the health status of the ADS-B service.
   */
  async health(): Promise<AdsbHealth> {
    return this.http.get<AdsbHealth>('/adsb/health');
  }
}
