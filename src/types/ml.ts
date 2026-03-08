import type { ICAOCode } from './common.js';

/**
 * Result of an ML-based flight time prediction.
 */
export interface FlightTimePrediction {
  /** Origin airport ICAO. */
  origin: ICAOCode;
  /** Destination airport ICAO. */
  destination: ICAOCode;
  /** Aircraft type used for the prediction (null if not specified). */
  aircraft_type: string | null;
  /** Great-circle distance in nautical miles. */
  distance_nm: number;
  /** Predicted gate-to-gate flight time in minutes. */
  estimated_minutes: number;
  /** Human-readable duration string (e.g., '7h 28m'). */
  estimated_hours_display: string;
  /** Lower bound of the estimate in minutes. */
  min_minutes?: number;
  /** Upper bound of the estimate in minutes. */
  max_minutes?: number;
  /** Model version used for the prediction. */
  model_version?: string;
  [key: string]: unknown;
}

/** Options for `ml.predictFlightTime()`. */
export interface FlightTimePredictionOptions {
  /** Origin airport ICAO code (required). */
  from: ICAOCode;
  /** Destination airport ICAO code (required). */
  to: ICAOCode;
  /** ICAO aircraft type code to use in the prediction (e.g., 'B744'). */
  aircraft?: string;
}
