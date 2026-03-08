import { HttpClient, type HttpClientOptions } from './http.js';
import { WeatherResource } from './resources/weather.js';
import { AirportsResource } from './resources/airports.js';
import { AirlinesResource } from './resources/airlines.js';
import { SchedulesResource } from './resources/schedules.js';
import { FlightStatusResource } from './resources/flight-status.js';
import { AdsbResource } from './resources/adsb.js';
import { AircraftResource } from './resources/aircraft.js';
import { ChartsResource } from './resources/charts.js';
import { NotamsResource } from './resources/notams.js';
import { DelaysResource } from './resources/delays.js';
import { DistanceResource } from './resources/distance.js';
import { MlResource } from './resources/ml.js';
import { BriefingResource } from './resources/briefing.js';
import type { RetryOptions } from './retry.js';

export interface SkyLinkClientOptions {
  /**
   * Your RapidAPI key for the SkyLink Aviation API.
   * Get yours at: https://rapidapi.com/skylink/api/skylink-api
   */
  apiKey: string;
  /**
   * Override the API base URL.
   * @default 'https://skylink-api.p.rapidapi.com'
   */
  baseUrl?: string;
  /**
   * Request timeout in milliseconds.
   * @default 30_000
   */
  timeout?: number;
  /**
   * Retry configuration for transient failures.
   * @default { maxRetries: 3, baseDelay: 500, maxDelay: 30_000 }
   */
  retry?: RetryOptions;
}

/**
 * The official SkyLink Aviation SDK client.
 *
 * @example
 * ```typescript
 * import { SkyLinkClient } from '@skylink/aviation-sdk';
 *
 * const client = new SkyLinkClient({
 *   apiKey: process.env.SKYLINK_API_KEY!,
 * });
 *
 * // Get the latest METAR for JFK
 * const metar = await client.weather.metar('KJFK');
 * console.log(metar.raw);
 *
 * // Track live aircraft near New York
 * const aircraft = await client.adsb.aircraft({ lat: 40.71, lon: -74.00, radius: 100 });
 * ```
 */
export class SkyLinkClient {
  private readonly http: HttpClient;

  /** Weather data: METARs, TAFs, winds aloft, PIREPs, AIRMETs/SIGMETs. */
  readonly weather: WeatherResource;

  /** Airport search by code, text, location, or IP address. */
  readonly airports: AirportsResource;

  /** Airline database lookup. */
  readonly airlines: AirlinesResource;

  /** Flight departure and arrival schedules. */
  readonly schedules: SchedulesResource;

  /** Real-time flight status by flight number. */
  readonly flightStatus: FlightStatusResource;

  /** Live ADS-B aircraft tracking. */
  readonly adsb: AdsbResource;

  /** Aircraft database lookup by registration or ICAO 24-bit address. */
  readonly aircraft: AircraftResource;

  /** Airport charts: diagrams, approaches, departures, arrivals. */
  readonly charts: ChartsResource;

  /** Active NOTAMs for airports. */
  readonly notams: NotamsResource;

  /** FAA ground delay programs and ground stops. */
  readonly delays: DelaysResource;

  /** Great-circle distance calculation. */
  readonly distance: DistanceResource;

  /** ML-based flight time predictions. */
  readonly ml: MlResource;

  /** Comprehensive pre-flight briefings. */
  readonly briefing: BriefingResource;

  constructor(opts: SkyLinkClientOptions) {
    const httpOpts: HttpClientOptions = {
      apiKey: opts.apiKey,
      ...(opts.baseUrl !== undefined && { baseUrl: opts.baseUrl }),
      ...(opts.timeout !== undefined && { timeout: opts.timeout }),
      ...(opts.retry !== undefined && { retry: opts.retry }),
    };

    this.http = new HttpClient(httpOpts);

    this.weather = new WeatherResource(this.http);
    this.airports = new AirportsResource(this.http);
    this.airlines = new AirlinesResource(this.http);
    this.schedules = new SchedulesResource(this.http);
    this.flightStatus = new FlightStatusResource(this.http);
    this.adsb = new AdsbResource(this.http);
    this.aircraft = new AircraftResource(this.http);
    this.charts = new ChartsResource(this.http);
    this.notams = new NotamsResource(this.http);
    this.delays = new DelaysResource(this.http);
    this.distance = new DistanceResource(this.http);
    this.ml = new MlResource(this.http);
    this.briefing = new BriefingResource(this.http);
  }
}
