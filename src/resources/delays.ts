import { BaseResource } from './base.js';
import type { FAADelay } from '../types/index.js';
import type { ICAOCode } from '../types/common.js';

/**
 * Delays resource — FAA ground delay programs and ground stops.
 */
export class DelaysResource extends BaseResource {
  /**
   * Retrieves all active FAA ground delay programs and ground stops.
   */
  async faaDelays(): Promise<FAADelay[]> {
    return this.http.get<FAADelay[]>('/delays/faa');
  }

  /**
   * Retrieves active FAA delays for a specific airport.
   *
   * @param icao - 4-letter ICAO airport code
   */
  async faaDelaysForAirport(icao: ICAOCode): Promise<FAADelay[]> {
    return this.http.get<FAADelay[]>(`/delays/faa/${icao.toUpperCase()}`);
  }
}
