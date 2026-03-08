import type { IATACode } from './common.js';

/**
 * Airline record.
 */
export interface Airline {
  /** ICAO 3-letter airline code (e.g., 'UAL'). */
  icao?: string;
  /** IATA 2-letter airline code (e.g., 'UA'). */
  iata?: IATACode;
  /** Full airline name. */
  name: string;
  /** Airline callsign. */
  callsign?: string;
  /** ISO 3166-1 alpha-2 country code. */
  country?: string;
  /** Whether the airline is currently active. */
  active?: boolean;
}

// --- Search option discriminated unions ---

export type AirlineSearchByIcao = {
  /** 3-letter ICAO airline code (e.g., 'UAL'). */
  icao: string;
  iata?: never;
};

export type AirlineSearchByIata = {
  /** 2-letter IATA airline code (e.g., 'UA'). */
  iata: IATACode;
  icao?: never;
};

/** Options for `airlines.search()`. Exactly one of `icao` or `iata` must be provided. */
export type AirlineSearchOptions = AirlineSearchByIcao | AirlineSearchByIata;
