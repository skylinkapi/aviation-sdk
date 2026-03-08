import type { Icao24, Registration } from './common.js';

/**
 * Detailed aircraft registration/database record.
 */
export interface AircraftDetails {
  /** ICAO 24-bit hex address. */
  icao24: Icao24;
  /** Registration / tail number. */
  registration?: Registration;
  /** ICAO aircraft type code (e.g., 'B738'). */
  type_code?: string;
  /** Full type name. */
  type_name?: string;
  /** Manufacturer. */
  manufacturer?: string;
  /** Operator / airline name. */
  operator?: string;
  /** Operator ICAO code. */
  operator_icao?: string;
  /** Operator IATA code. */
  operator_iata?: string;
  /** Country of registration (ISO 3166-1 alpha-2). */
  country?: string;
  /** Whether the aircraft is military. */
  military?: boolean;
  /** Whether the aircraft is a government aircraft. */
  government?: boolean;
  /** Number of engines. */
  engines?: number;
  /** Engine type (e.g., 'jet', 'piston', 'turboprop'). */
  engine_type?: string;
  /** Year of manufacture. */
  year_manufactured?: number;
  /** Serial / construction number. */
  serial_number?: string;
  [key: string]: unknown;
}

/**
 * A photo of an aircraft.
 */
export interface AircraftPhoto {
  /** URL to the photo. */
  url: string;
  /** Thumbnail URL. */
  thumbnail?: string;
  /** Photo author / photographer. */
  author?: string;
  /** License string. */
  license?: string;
  /** Source website. */
  source?: string;
}

/**
 * Statistics about the aircraft database.
 */
export interface AircraftDatabaseStats {
  /** Total aircraft in the database. */
  total_aircraft?: number;
  /** Aircraft with photos. */
  aircraft_with_photos?: number;
  /** Last updated timestamp (ISO 8601). */
  last_updated?: string;
  [key: string]: unknown;
}

/** Options for `aircraft.byRegistration()`. */
export interface AircraftByRegistrationOptions {
  /** Include aircraft photos in the response. Default: true. */
  photos?: boolean;
}

/** Options for `aircraft.byIcao24()`. */
export interface AircraftByIcao24Options {
  /** Include aircraft photos in the response. Default: true. */
  photos?: boolean;
}
