import type { ICAOCode } from './common.js';

/**
 * Chart category codes as returned by the API.
 * - GEN: General (alternate minimums, takeoff minimums, etc.)
 * - SID: Standard Instrument Departure
 * - STAR: Standard Terminal Arrival Route
 * - APP: Approach procedures
 */
export type ChartCategory = 'GEN' | 'SID' | 'STAR' | 'APP';

/**
 * Source of chart data.
 */
export interface ChartSource {
  /** Source identifier (e.g., 'faa', 'france', 'tajikistan'). */
  source_id: string;
  /** Human-readable source name. */
  name: string;
  /** ICAO prefix codes covered by this source. */
  icao_prefixes?: string[];
}

/**
 * A single aviation chart.
 */
export interface Chart {
  /** Chart name / title. */
  name: string;
  /** Direct URL to the chart PDF. */
  url: string;
  /** Chart category code. */
  category: ChartCategory;
  [key: string]: unknown;
}

/**
 * Response from `charts.forAirport()` and `charts.byCategory()`.
 * Charts are grouped by category key.
 */
export interface ChartsResponse {
  /** Airport ICAO code. */
  icao_code: ICAOCode;
  /** Chart source used (e.g., 'faa'). */
  source: string;
  /** Charts grouped by category. */
  charts: Partial<Record<ChartCategory, Chart[]>>;
  /** Total number of charts. */
  total_count?: number;
  /** Timestamp when charts were fetched (ISO 8601). */
  fetched_at?: string;
}

/** Options for `charts.forAirport()`. */
export interface AirportChartsOptions {
  /** Override the auto-detected chart source. */
  source?: string;
}

/** Options for `charts.byCategory()`. */
export interface ChartsByCategoryOptions {
  /** Override the auto-detected chart source. */
  source?: string;
}
