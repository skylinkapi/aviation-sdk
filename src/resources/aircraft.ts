import { BaseResource } from './base.js';
import type {
  AircraftDetails,
  AircraftDatabaseStats,
  AircraftByRegistrationOptions,
  AircraftByIcao24Options,
} from '../types/index.js';
import type { Registration, Icao24 } from '../types/common.js';

/**
 * Aircraft resource — lookup aircraft by registration or ICAO 24-bit address.
 */
export class AircraftResource extends BaseResource {
  /**
   * Looks up an aircraft by its registration/tail number.
   *
   * @param registration - Aircraft registration (e.g., 'N12345', 'G-BOAC')
   * @param opts - Optional parameters
   */
  async byRegistration(
    registration: Registration,
    opts?: AircraftByRegistrationOptions,
  ): Promise<AircraftDetails> {
    return this.http.get<AircraftDetails>(
      `/aircraft/registration/${encodeURIComponent(registration.toUpperCase())}`,
      opts,
    );
  }

  /**
   * Looks up an aircraft by its ICAO 24-bit transponder hex address.
   *
   * @param hex - ICAO 24-bit hex address (e.g., 'a0b1c2')
   * @param opts - Optional parameters
   */
  async byIcao24(hex: Icao24, opts?: AircraftByIcao24Options): Promise<AircraftDetails> {
    return this.http.get<AircraftDetails>(
      `/aircraft/icao24/${hex.toLowerCase()}`,
      opts,
    );
  }

  /**
   * Retrieves statistics about the aircraft database.
   */
  async databaseStats(): Promise<AircraftDatabaseStats> {
    return this.http.get<AircraftDatabaseStats>('/aircraft/database/stats');
  }
}
