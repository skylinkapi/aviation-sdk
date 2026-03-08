import { BaseResource } from './base.js';
import type {
  Airport,
  AirportSearchOptions,
  AirportTextSearchOptions,
  AirportLocationSearchOptions,
  AirportIpSearchOptions,
} from '../types/index.js';

/**
 * Airports resource — search by code, text, location, or IP address.
 */
export class AirportsResource extends BaseResource {
  /**
   * Looks up an airport by its ICAO or IATA code.
   *
   * @example
   * // By ICAO
   * await client.airports.search({ icao: 'KJFK' });
   * // By IATA
   * await client.airports.search({ iata: 'JFK' });
   */
  async search(opts: AirportSearchOptions): Promise<Airport> {
    const params: Record<string, unknown> = {};
    if ('icao' in opts && opts.icao !== undefined) params['icao'] = opts.icao;
    if ('iata' in opts && opts.iata !== undefined) params['iata'] = opts.iata;
    if (opts.type !== undefined) params['type'] = opts.type;
    return this.http.get<Airport>('/airports/search', params);
  }

  /**
   * Searches for airports by a free-text query (name, city, code).
   *
   * @param q - Search query string
   * @param opts - Optional filters
   */
  async searchText(q: string, opts?: AirportTextSearchOptions): Promise<Airport[]> {
    return this.http.get<Airport[]>('/airports/search/text', { q, ...opts });
  }

  /**
   * Finds airports within a given radius of a geographic coordinate.
   *
   * @param opts - Location and radius options
   */
  async searchByLocation(opts: AirportLocationSearchOptions): Promise<Airport[]> {
    return this.http.get<Airport[]>('/airports/search/location', opts);
  }

  /**
   * Finds airports near a given IP address (or the caller's IP if omitted).
   *
   * @param opts - IP address and optional filters
   */
  async searchByIp(opts?: AirportIpSearchOptions): Promise<Airport[]> {
    return this.http.get<Airport[]>('/airports/search/ip', opts);
  }
}
