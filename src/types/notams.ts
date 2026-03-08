import type { ICAOCode } from './common.js';

/**
 * A Notice to Air Missions (NOTAM) entry.
 */
export interface NOTAMEntry {
  /** NOTAM number (e.g., '4/1234'). */
  id?: string;
  /** Related airport ICAO code. */
  icao: ICAOCode;
  /** NOTAM type/classification. */
  type?: string;
  /** Affected area or FIR. */
  area?: string;
  /** Raw NOTAM text. */
  raw: string;
  /** NOTAM purpose codes. */
  purpose?: string[];
  /** Subject/Q-code. */
  subject?: string;
  /** Effective from (ISO 8601). */
  effective_from?: string;
  /** Effective to (ISO 8601). */
  effective_to?: string;
  /** Whether the NOTAM is permanent. */
  permanent?: boolean;
  /** Lower altitude limit. */
  lower_limit?: string;
  /** Upper altitude limit. */
  upper_limit?: string;
  /** Decoded/human-readable text, if available. */
  decoded?: string;
  [key: string]: unknown;
}
