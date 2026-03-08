import type { Icao24, Coordinates, BBox } from './common.js';

/**
 * A single aircraft tracked via ADS-B.
 */
export interface AircraftResponse {
  /** ICAO 24-bit transponder hex address. */
  icao24: Icao24;
  /** Aircraft callsign / flight number. */
  callsign?: string;
  /** Aircraft registration / tail number. */
  registration?: string;
  /** ICAO aircraft type code. */
  aircraft_type?: string;
  /** Current position. */
  position?: AircraftPosition;
  /** Squawk code (4-digit octal string). */
  squawk?: string;
  /** Whether the aircraft is on the ground. */
  on_ground?: boolean;
  /** Origin ICAO (if available). */
  origin?: string;
  /** Destination ICAO (if available). */
  destination?: string;
  /** Last contact timestamp (Unix epoch seconds). */
  last_contact?: number;
  [key: string]: unknown;
}

export interface AircraftPosition {
  coordinates: Coordinates;
  /** Geometric/barometric altitude in feet. */
  altitude_ft?: number;
  /** Ground speed in knots. */
  ground_speed_kts?: number;
  /** True track / heading in degrees. */
  track?: number;
  /** Vertical rate in ft/min. */
  vertical_rate?: number;
}

/**
 * ADS-B feed statistics.
 */
export interface AdsbStatistics {
  /** Total aircraft currently tracked. */
  aircraft_total?: number;
  /** Aircraft with positions. */
  aircraft_with_position?: number;
  /** Aircraft with flight info. */
  aircraft_with_flight?: number;
  /** Messages per second received. */
  messages_per_second?: number;
  /** Timestamp of the statistics snapshot (ISO 8601). */
  timestamp?: string;
  [key: string]: unknown;
}

/**
 * ADS-B service health status.
 */
export interface AdsbHealth {
  /** Whether the service is healthy. */
  healthy: boolean;
  /** Service status string. */
  status?: string;
  /** Uptime in seconds. */
  uptime_seconds?: number;
  /** Timestamp (ISO 8601). */
  timestamp?: string;
  [key: string]: unknown;
}

/** Options for `adsb.aircraft()`. */
export interface AdsbAircraftOptions {
  /** Filter to aircraft within this bounding box [lat1, lon1, lat2, lon2]. Serialized as 'lat1,lon1,lat2,lon2'. */
  bbox?: BBox;
  /** Center latitude for radius-based search. */
  lat?: number;
  /** Center longitude for radius-based search. */
  lon?: number;
  /** Search radius in **kilometers**. */
  radius?: number;
  /** Filter by callsign (partial match). */
  callsign?: string;
  /** Filter by ICAO 24-bit hex address (6 characters). */
  icao24?: Icao24;
  /** Filter by aircraft registration / tail number. */
  registration?: string;
  /** Filter by operating airline. */
  airline?: string;
  /** Minimum altitude filter in feet. */
  min_alt?: number;
  /** Maximum altitude filter in feet. */
  max_alt?: number;
  /** Minimum ground speed filter in knots. */
  min_speed?: number;
  /** Maximum ground speed filter in knots. */
  max_speed?: number;
  /** Whether to include aircraft photos in the response. Default: false. */
  photos?: boolean;
}
