import { BaseResource } from './base.js';
import type { FlightStatus } from '../types/index.js';

/**
 * Flight status resource — real-time flight tracking by flight number.
 */
export class FlightStatusResource extends BaseResource {
  /**
   * Retrieves the current status of a flight by its flight number.
   *
   * @param flightNumber - IATA or ICAO flight number (e.g., 'UA100', 'UAL100')
   *
   * @example
   * const status = await client.flightStatus.get('UA100');
   * console.log(status.position?.coordinates);
   */
  async get(flightNumber: string): Promise<FlightStatus> {
    return this.http.get<FlightStatus>(`/flight_status/${encodeURIComponent(flightNumber)}`);
  }
}
