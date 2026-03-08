import { BaseResource } from './base.js';
import type { NOTAMEntry } from '../types/index.js';
import type { ICAOCode } from '../types/common.js';

/**
 * NOTAMs resource — active Notices to Air Missions for an airport.
 */
export class NotamsResource extends BaseResource {
  /**
   * Retrieves all active NOTAMs for a given airport.
   *
   * @param icao - 4-letter ICAO airport code
   */
  async forAirport(icao: ICAOCode): Promise<NOTAMEntry[]> {
    return this.http.get<NOTAMEntry[]>(`/notams/${icao.toUpperCase()}`);
  }
}
