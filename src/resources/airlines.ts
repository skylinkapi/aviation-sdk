import { BaseResource } from './base.js';
import type { Airline, AirlineSearchOptions } from '../types/index.js';

/**
 * Airlines resource — search the airline database.
 */
export class AirlinesResource extends BaseResource {
  /**
   * Searches for an airline by ICAO code or IATA code.
   *
   * @example
   * await client.airlines.search({ icao: 'UAL' });
   * await client.airlines.search({ iata: 'UA' });
   */
  async search(opts: AirlineSearchOptions): Promise<Airline[]> {
    return this.http.get<Airline[]>('/airlines/search', opts);
  }
}
