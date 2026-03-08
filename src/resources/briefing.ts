import { BaseResource } from './base.js';
import type { FlightBriefingResponse, FlightBriefingOptions } from '../types/index.js';

/**
 * Briefing resource — comprehensive pre-flight weather and NOTAM briefings.
 */
export class BriefingResource extends BaseResource {
  /**
   * Retrieves a comprehensive pre-flight briefing for a given route.
   *
   * Includes METARs, TAFs, NOTAMs, and optionally PIREPs for origin and destination.
   *
   * @param opts - Origin, destination, and optional content flags
   *
   * @example
   * const briefing = await client.briefing.flight({
   *   origin: 'KJFK',
   *   destination: 'EGLL',
   *   include_pireps: true,
   *   format: 'json',
   * });
   */
  async flight(opts: FlightBriefingOptions): Promise<FlightBriefingResponse> {
    return this.http.get<FlightBriefingResponse>('/briefing/flight', opts);
  }
}
