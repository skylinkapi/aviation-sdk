import type { ICAOCode, IATACode, Coordinates } from './common.js';

/**
 * Real-time flight status.
 */
export interface FlightStatus {
  /** Flight number as queried. */
  flight_number: string;
  /** Airline IATA code. */
  airline_iata?: IATACode;
  /** Airline ICAO code. */
  airline_icao?: string;
  /** Origin airport ICAO. */
  origin_icao: ICAOCode;
  /** Origin airport IATA. */
  origin_iata?: IATACode;
  /** Destination airport ICAO. */
  destination_icao: ICAOCode;
  /** Destination airport IATA. */
  destination_iata?: IATACode;
  /** Scheduled departure (ISO 8601). */
  scheduled_departure?: string;
  /** Scheduled arrival (ISO 8601). */
  scheduled_arrival?: string;
  /** Estimated departure (ISO 8601). */
  estimated_departure?: string;
  /** Estimated arrival (ISO 8601). */
  estimated_arrival?: string;
  /** Actual departure (ISO 8601). */
  actual_departure?: string;
  /** Actual arrival (ISO 8601). */
  actual_arrival?: string;
  /** Current flight status. */
  status?: string;
  /** Aircraft registration. */
  registration?: string;
  /** Aircraft ICAO type code. */
  aircraft_type?: string;
  /** Current position, if airborne. */
  position?: FlightPosition;
  /** Delay in minutes. */
  delay_minutes?: number;
  [key: string]: unknown;
}

export interface FlightPosition {
  /** Current coordinates. */
  coordinates: Coordinates;
  /** Altitude in feet. */
  altitude_ft?: number;
  /** Ground speed in knots. */
  ground_speed_kts?: number;
  /** True heading in degrees. */
  heading?: number;
  /** Vertical rate in ft/min. */
  vertical_rate?: number;
  /** Position timestamp (ISO 8601). */
  timestamp?: string;
}
