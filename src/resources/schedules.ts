import { BaseResource } from './base.js';
import type { ScheduledFlight, DeparturesOptions, ArrivalsOptions } from '../types/index.js';

/**
 * Schedules resource — flight departure and arrival schedules.
 */
export class SchedulesResource extends BaseResource {
  /**
   * Retrieves scheduled departures for an airport.
   *
   * @param opts - Airport ICAO code and optional date/limit
   */
  async departures(opts: DeparturesOptions): Promise<ScheduledFlight[]> {
    return this.http.get<ScheduledFlight[]>('/schedules/departures', opts);
  }

  /**
   * Retrieves scheduled arrivals for an airport.
   *
   * @param opts - Airport ICAO code and optional date/limit
   */
  async arrivals(opts: ArrivalsOptions): Promise<ScheduledFlight[]> {
    return this.http.get<ScheduledFlight[]>('/schedules/arrivals', opts);
  }
}
