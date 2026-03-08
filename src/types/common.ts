/**
 * ICAO 4-letter airport code (e.g., 'KJFK', 'EGLL').
 */
export type ICAOCode = string;

/**
 * IATA 3-letter airport/airline code (e.g., 'JFK', 'LHR').
 */
export type IATACode = string;

/**
 * ICAO 24-bit transponder hex address (e.g., 'a0b1c2').
 */
export type Icao24 = string;

/**
 * Aircraft registration/tail number (e.g., 'N12345', 'G-BOAC').
 */
export type Registration = string;

/**
 * Geographic coordinates.
 */
export interface Coordinates {
  lat: number;
  lon: number;
}

/**
 * Bounding box as [minLat, minLon, maxLat, maxLon].
 */
export type BBox = [number, number, number, number];

/**
 * Pagination options shared across list endpoints.
 */
export interface PaginationOptions {
  /** Maximum number of results to return. */
  limit?: number;
  /** Offset for pagination. */
  offset?: number;
}
