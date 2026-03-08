/**
 * Decoded METAR observation.
 */
export interface MetarResponse {
  /** Raw METAR string. */
  raw: string;
  /** ICAO station identifier. */
  station: string;
  /** Observation time (ISO 8601). */
  time: string;
  /** Wind direction in degrees (true north). */
  wind_direction?: number;
  /** Wind speed in knots. */
  wind_speed?: number;
  /** Wind gust speed in knots, if present. */
  wind_gust?: number;
  /** Visibility in statute miles. */
  visibility?: number;
  /** Sky conditions. */
  sky_condition?: SkyCondition[];
  /** Temperature in Celsius. */
  temperature?: number;
  /** Dew point in Celsius. */
  dew_point?: number;
  /** Altimeter setting in inHg. */
  altimeter?: number;
  /** Present weather phenomena codes. */
  weather?: string[];
  /** Flight category: VFR, MVFR, IFR, or LIFR. */
  flight_category?: 'VFR' | 'MVFR' | 'IFR' | 'LIFR';
  /** Whether this is a special (SPECI) observation. */
  is_special?: boolean;
  /** Raw or parsed data (depends on `parsed` query param). */
  [key: string]: unknown;
}

export interface SkyCondition {
  /** Sky cover code: SKC, FEW, SCT, BKN, OVC, OVX. */
  cover: string;
  /** Base altitude in hundreds of feet (e.g., 18 = 1,800 ft). */
  base_ft_agl?: number;
}

/**
 * Terminal Aerodrome Forecast (TAF).
 */
export interface TafResponse {
  /** Raw TAF string. */
  raw: string;
  /** ICAO station identifier. */
  station: string;
  /** Issue time (ISO 8601). */
  issue_time: string;
  /** Valid from time (ISO 8601). */
  valid_from: string;
  /** Valid to time (ISO 8601). */
  valid_to: string;
  /** Forecast periods. */
  forecast?: TafForecast[];
  [key: string]: unknown;
}

export interface TafForecast {
  /** Period start time (ISO 8601). */
  from: string;
  /** Period end time (ISO 8601). */
  to: string;
  /** Change type: FM, TEMPO, BECMG, etc. */
  change_type?: string;
  wind_direction?: number;
  wind_speed?: number;
  wind_gust?: number;
  visibility?: number;
  sky_condition?: SkyCondition[];
  weather?: string[];
}

/**
 * Winds aloft forecast data point.
 */
export interface WindsAloftResponse {
  station: string;
  /** Valid time (ISO 8601). */
  valid_time: string;
  /** Altitude levels in feet. */
  levels: WindsAloftLevel[];
  [key: string]: unknown;
}

export interface WindsAloftLevel {
  /** Altitude in feet MSL. */
  altitude_ft: number;
  /** Wind direction in degrees. */
  wind_direction?: number;
  /** Wind speed in knots. */
  wind_speed?: number;
  /** Temperature in Celsius. */
  temperature?: number;
}

/**
 * Pilot Weather Report (PIREP).
 */
export interface PIREPReport {
  /** Raw PIREP string. */
  raw: string;
  /** Report type: UA (routine) or UUA (urgent). */
  report_type?: 'UA' | 'UUA';
  /** Location where the report was filed. */
  location?: string;
  /** Observation time (ISO 8601). */
  time: string;
  /** Flight level in hundreds of feet (e.g., 180 = FL180). */
  flight_level?: number;
  /** Aircraft type. */
  aircraft_type?: string;
  /** Sky condition report. */
  sky_condition?: string;
  /** Temperature in Celsius. */
  temperature?: number;
  /** Wind direction. */
  wind_direction?: number;
  /** Wind speed in knots. */
  wind_speed?: number;
  /** Turbulence report. */
  turbulence?: string;
  /** Icing report. */
  icing?: string;
  [key: string]: unknown;
}

/**
 * AIRMET/SIGMET advisory.
 */
export interface AirSigmetResponse {
  /** Unique AIRMET/SIGMET identifier. */
  id?: string;
  /** Type: AIRMET or SIGMET. */
  type: 'AIRMET' | 'SIGMET';
  /** Raw advisory text. */
  raw?: string;
  /** Phenomenon type (e.g., 'TURB', 'ICE', 'IFR', 'CONVECTIVE'). */
  hazard?: string;
  /** Valid from time (ISO 8601). */
  valid_from?: string;
  /** Valid to time (ISO 8601). */
  valid_to?: string;
  /** Affected area description. */
  area?: string;
  [key: string]: unknown;
}
