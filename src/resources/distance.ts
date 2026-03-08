import { BaseResource } from './base.js';
import type { DistanceResponse, DistanceOptions } from '../types/index.js';

/**
 * Distance resource — great-circle distance calculation between airports or coordinates.
 */
export class DistanceResource extends BaseResource {
  /**
   * Calculates the great-circle distance between two points (airports or coordinates).
   *
   * @param opts - Origin and destination using `from_icao`/`to_icao` or `from_lat`/`from_lon`/`to_lat`/`to_lon`
   *
   * @example
   * // By ICAO
   * await client.distance.calculate({ from_icao: 'KJFK', to_icao: 'EGLL' });
   * // By coordinates
   * await client.distance.calculate({
   *   from_lat: 40.64, from_lon: -73.78,
   *   to_lat: 51.48, to_lon: -0.46,
   * });
   */
  async calculate(opts: DistanceOptions): Promise<DistanceResponse> {
    return this.http.get<DistanceResponse>('/distance', opts);
  }
}
