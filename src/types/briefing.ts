import type { ICAOCode } from './common.js';
import type { MetarResponse, TafResponse, WindsAloftResponse, PIREPReport, AirSigmetResponse } from './weather.js';
import type { NOTAMEntry } from './notams.js';
import type { FAADelay } from './delays.js';

/**
 * Comprehensive weather and NOTAMs briefing for a single airport.
 */
export interface AirportBriefing {
  /** Airport ICAO code. */
  icao: ICAOCode;
  /** Current METAR. */
  metar?: MetarResponse;
  /** Current TAF. */
  taf?: TafResponse;
  /** Active NOTAMs for this airport. */
  notams?: NOTAMEntry[];
  /** Active FAA delays for this airport. */
  delays?: FAADelay[];
}

/**
 * Full flight briefing response combining origin, destination, and en-route data.
 */
export interface FlightBriefingResponse {
  /** Origin airport briefing. */
  origin: AirportBriefing;
  /** Destination airport briefing. */
  destination: AirportBriefing;
  /** Alternate airport briefings, if requested. */
  alternates?: AirportBriefing[];
  /** En-route winds aloft. */
  winds_aloft?: WindsAloftResponse[];
  /** En-route PIREPs. */
  pireps?: PIREPReport[];
  /** Active AIRMETs/SIGMETs along the route. */
  air_sigmets?: AirSigmetResponse[];
  /** Route distance in nautical miles. */
  distance_nm?: number;
  /** Estimated flight time in minutes (from ML prediction, if available). */
  estimated_duration_minutes?: number;
  [key: string]: unknown;
}

/** Options for `briefing.flight()`. */
export interface FlightBriefingOptions {
  /** Origin airport ICAO code (required). */
  origin: ICAOCode;
  /** Destination airport ICAO code (required). */
  destination: ICAOCode;
  /** Include METAR/TAF weather data. Default: true. */
  include_weather?: boolean;
  /** Include NOTAMs. Default: true. */
  include_notams?: boolean;
  /** Include PIREPs. Default: false. */
  include_pireps?: boolean;
  /** Output format. Default: 'json'. */
  format?: 'json' | 'markdown' | 'plain_text' | 'html';
}
