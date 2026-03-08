import type { ICAOCode, Coordinates } from './common.js';

/**
 * A point used as input for the distance calculation.
 */
export interface DistancePoint {
  /** ICAO airport code (used if `coordinates` not provided). */
  icao?: ICAOCode;
  /** Explicit coordinates (used if `icao` not provided). */
  coordinates?: Coordinates;
}

/**
 * Result of a distance calculation between two points.
 */
export interface DistanceResponse {
  /** Origin point details. */
  origin: DistanceResultPoint;
  /** Destination point details. */
  destination: DistanceResultPoint;
  /** Great-circle distance in nautical miles. */
  distance_nm: number;
  /** Great-circle distance in kilometers. */
  distance_km?: number;
  /** Great-circle distance in statute miles. */
  distance_mi?: number;
  /** Initial bearing from origin to destination (degrees true). */
  bearing?: number;
}

export interface DistanceResultPoint {
  /** ICAO code, if applicable. */
  icao?: ICAOCode;
  /** Resolved coordinates. */
  coordinates: Coordinates;
  /** Airport name, if ICAO was provided. */
  name?: string;
}

/** Options for `distance.calculate()`. */
export interface DistanceOptions {
  /** Origin airport ICAO code. */
  from_icao?: ICAOCode;
  /** Destination airport ICAO code. */
  to_icao?: ICAOCode;
  /** Origin latitude (alternative to from_icao). */
  from_lat?: number;
  /** Origin longitude (alternative to from_icao). */
  from_lon?: number;
  /** Destination latitude (alternative to to_icao). */
  to_lat?: number;
  /** Destination longitude (alternative to to_icao). */
  to_lon?: number;
  /** Distance unit for the response. Default: 'nm'. */
  unit?: 'nm' | 'km' | 'mi';
}
