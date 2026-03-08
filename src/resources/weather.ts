import { BaseResource } from './base.js';
import type {
  MetarResponse,
  TafResponse,
  WindsAloftResponse,
  PIREPReport,
  AirSigmetResponse,
} from '../types/index.js';
import type { ICAOCode } from '../types/common.js';

export interface MetarOptions {
  /** Return a decoded/structured object instead of raw text. */
  parsed?: boolean;
}

export interface TafOptions {
  /** Return a decoded/structured object instead of raw text. */
  parsed?: boolean;
}

export interface WindsAloftOptions {
  /** Forecast period in hours. Default: 12. */
  forecast?: 6 | 12 | 24;
  /** Altitude range. Default: 'low'. */
  level?: 'low' | 'high';
}

export interface PirepsOptions {
  /** Search radius in nautical miles. Default: 100. */
  radius_nm?: number;
  /** Time window in hours. Default: 2. */
  hours?: number;
}

export interface AirSigmetOptions {
  /** Filter by advisory type (lowercase). */
  type?: 'airmet' | 'sigmet';
}

/**
 * Weather resource — METARs, TAFs, winds aloft, PIREPs, and AIRMETs/SIGMETs.
 */
export class WeatherResource extends BaseResource {
  /**
   * Retrieves the latest METAR for the given ICAO station.
   *
   * @param icao - 4-letter ICAO airport/station code (e.g., 'KJFK')
   * @param opts - Optional parameters
   */
  async metar(icao: ICAOCode, opts?: MetarOptions): Promise<MetarResponse> {
    return this.http.get<MetarResponse>(`/weather/metar/${icao.toUpperCase()}`, opts);
  }

  /**
   * Retrieves the latest TAF for the given ICAO station.
   *
   * @param icao - 4-letter ICAO airport/station code
   * @param opts - Optional parameters
   */
  async taf(icao: ICAOCode, opts?: TafOptions): Promise<TafResponse> {
    return this.http.get<TafResponse>(`/weather/taf/${icao.toUpperCase()}`, opts);
  }

  /**
   * Retrieves winds aloft forecast data for the given ICAO station.
   *
   * @param icao - 4-letter ICAO airport/station code
   * @param opts - Optional parameters
   */
  async windsAloft(icao: ICAOCode, opts?: WindsAloftOptions): Promise<WindsAloftResponse> {
    return this.http.get<WindsAloftResponse>(
      `/weather/winds-aloft/${icao.toUpperCase()}`,
      opts,
    );
  }

  /**
   * Retrieves recent PIREPs (Pilot Weather Reports) near the given ICAO station.
   *
   * @param icao - 4-letter ICAO airport/station code
   * @param opts - Optional parameters
   */
  async pireps(icao: ICAOCode, opts?: PirepsOptions): Promise<PIREPReport[]> {
    return this.http.get<PIREPReport[]>(`/weather/pireps/${icao.toUpperCase()}`, opts);
  }

  /**
   * Retrieves active AIRMETs and SIGMETs near the given ICAO station.
   *
   * @param icao - 4-letter ICAO airport/station code
   * @param opts - Optional parameters
   */
  async airSigmet(icao: ICAOCode, opts?: AirSigmetOptions): Promise<AirSigmetResponse[]> {
    return this.http.get<AirSigmetResponse[]>(
      `/weather/airsigmet/${icao.toUpperCase()}`,
      opts,
    );
  }
}
