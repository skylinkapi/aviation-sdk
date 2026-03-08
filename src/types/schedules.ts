import type { ICAOCode, IATACode } from './common.js';

/**
 * A scheduled flight departure or arrival.
 */
export interface ScheduledFlight {
  /** IATA or ICAO flight number (e.g., 'UA100', 'UAL100'). */
  flight_number: string;
  /** Airline IATA code. */
  airline_iata?: IATACode;
  /** Airline ICAO code. */
  airline_icao?: string;
  /** Origin airport ICAO code. */
  origin_icao: ICAOCode;
  /** Origin airport IATA code. */
  origin_iata?: IATACode;
  /** Destination airport ICAO code. */
  destination_icao: ICAOCode;
  /** Destination airport IATA code. */
  destination_iata?: IATACode;
  /** Scheduled departure time (ISO 8601). */
  scheduled_departure?: string;
  /** Scheduled arrival time (ISO 8601). */
  scheduled_arrival?: string;
  /** Estimated departure time (ISO 8601). */
  estimated_departure?: string;
  /** Estimated arrival time (ISO 8601). */
  estimated_arrival?: string;
  /** Actual departure time (ISO 8601). */
  actual_departure?: string;
  /** Actual arrival time (ISO 8601). */
  actual_arrival?: string;
  /** Flight status (e.g., 'scheduled', 'active', 'landed', 'cancelled'). */
  status?: string;
  /** Gate information. */
  gate?: string;
  /** Terminal information. */
  terminal?: string;
  /** Delay in minutes (positive = late). */
  delay_minutes?: number;
  [key: string]: unknown;
}

/** Base options shared by departures and arrivals. */
interface ScheduleBaseOptions {
  /** ICAO airport code (one of icao or iata required). */
  icao?: ICAOCode;
  /** IATA airport code (one of icao or iata required). */
  iata?: IATACode;
  /** Filter by date in DD-MM-YYYY format. Defaults to today. */
  date?: string;
  /** Filter by time in HH:MM format. */
  time?: string;
  /** Filter by Unix timestamp in milliseconds. */
  ts?: number;
}

/** Options for `schedules.departures()`. */
export type DeparturesOptions = ScheduleBaseOptions;

/** Options for `schedules.arrivals()`. */
export type ArrivalsOptions = ScheduleBaseOptions;
