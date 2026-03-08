import type { ICAOCode } from './common.js';

/**
 * An FAA ground delay or ground stop program.
 */
export interface FAADelay {
  /** Program type: 'GDP', 'GSP', 'AFP', etc. */
  type?: string;
  /** Affected airport ICAO code. */
  icao?: ICAOCode;
  /** Affected airport IATA code. */
  iata?: string;
  /** Reason for the delay. */
  reason?: string;
  /** Average delay in minutes. */
  avg_delay_minutes?: number;
  /** Minimum delay in minutes. */
  min_delay_minutes?: number;
  /** Maximum delay in minutes. */
  max_delay_minutes?: number;
  /** Program closure time (ISO 8601). */
  closure_time?: string;
  /** Program end time (ISO 8601). */
  end_time?: string;
  /** Trend: 'Increasing', 'Decreasing', 'Constant'. */
  trend?: string;
  /** Departure fix, if applicable. */
  departure_fix?: string;
  [key: string]: unknown;
}
