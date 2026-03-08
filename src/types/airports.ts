import type { ICAOCode, IATACode, Coordinates } from './common.js';

/**
 * Airport type classification.
 */
export type AirportType =
  | 'large_airport'
  | 'medium_airport'
  | 'small_airport'
  | 'heliport'
  | 'seaplane_base'
  | 'balloonport'
  | 'closed';

/**
 * Full airport record.
 */
export interface Airport {
  /** ICAO identifier. */
  icao: ICAOCode;
  /** IATA identifier, if assigned. */
  iata?: IATACode;
  /** Airport name. */
  name: string;
  /** Airport type. */
  type: AirportType;
  /** ISO 3166-1 alpha-2 country code. */
  country: string;
  /** State or region. */
  region?: string;
  /** City served. */
  municipality?: string;
  /** Geographic coordinates. */
  coordinates: Coordinates;
  /** Elevation in feet MSL. */
  elevation_ft?: number;
  /** URL to airport Wikipedia page or website. */
  home_link?: string;
  /** URL to airport Wikipedia page. */
  wikipedia_link?: string;
  /** Whether the airport has scheduled airline service. */
  scheduled_service?: boolean;
  /** GPS code (usually same as ICAO). */
  gps_code?: string;
  /** Local airport code. */
  local_code?: string;
  /** Distance in nautical miles from query point (populated for location/IP searches). */
  distance_nm?: number;
}

// --- Search option discriminated unions ---

/**
 * Search by ICAO code (mutually exclusive with `iata`).
 */
export type AirportSearchByIcao = {
  icao: ICAOCode;
  iata?: never;
  type?: AirportType;
};

/**
 * Search by IATA code (mutually exclusive with `icao`).
 */
export type AirportSearchByIata = {
  iata: IATACode;
  icao?: never;
  type?: AirportType;
};

/** Options for `airports.search()`. */
export type AirportSearchOptions = AirportSearchByIcao | AirportSearchByIata;

/** Options for `airports.searchText()`. */
export interface AirportTextSearchOptions {
  /** Maximum results to return. */
  limit?: number;
  /** Filter by airport type. */
  type?: AirportType;
}

/** Options for `airports.searchByLocation()`. */
export interface AirportLocationSearchOptions {
  /** Latitude of the center point. */
  lat: number;
  /** Longitude of the center point. */
  lon: number;
  /** Search radius in nautical miles. */
  radius?: number;
  /** Maximum results to return. */
  limit?: number;
  /** Filter by airport type. */
  type?: AirportType;
}

/** Options for `airports.searchByIp()`. */
export interface AirportIpSearchOptions {
  /** IPv4 or IPv6 address. If omitted, the caller's IP is used. */
  ip?: string;
  /** Search radius in nautical miles. */
  radius?: number;
  /** Maximum results to return. */
  limit?: number;
  /** Filter by airport type. */
  type?: AirportType;
}
