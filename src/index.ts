/**
 * @skylink/aviation-sdk
 *
 * Official TypeScript/JavaScript SDK for the SkyLink Aviation API.
 * Real-time flight data, weather, ADS-B tracking, airport charts, and more.
 *
 * @see https://skylinkapi.com
 * @see https://github.com/skylinkapi/aviation-sdk
 */

// Main client
export { SkyLinkClient } from './client.js';
export type { SkyLinkClientOptions } from './client.js';

// Errors
export { SkyLinkError } from './error.js';
export type { SkyLinkErrorCode } from './error.js';

// Retry options
export type { RetryOptions } from './retry.js';

// HTTP utilities (for advanced users)
export { cleanParams, DEFAULT_BASE_URL, RAPIDAPI_HOST } from './http.js';

// Resource classes (for extension / testing)
export { WeatherResource } from './resources/weather.js';
export { AirportsResource } from './resources/airports.js';
export { AirlinesResource } from './resources/airlines.js';
export { SchedulesResource } from './resources/schedules.js';
export { FlightStatusResource } from './resources/flight-status.js';
export { AdsbResource } from './resources/adsb.js';
export { AircraftResource } from './resources/aircraft.js';
export { ChartsResource } from './resources/charts.js';
export { NotamsResource } from './resources/notams.js';
export { DelaysResource } from './resources/delays.js';
export { DistanceResource } from './resources/distance.js';
export { MlResource } from './resources/ml.js';
export { BriefingResource } from './resources/briefing.js';

// Resource-specific option types
export type { MetarOptions, TafOptions, WindsAloftOptions, PirepsOptions, AirSigmetOptions } from './resources/weather.js';

// All domain types
export type {
  // Common primitives
  ICAOCode,
  IATACode,
  Icao24,
  Registration,
  Coordinates,
  BBox,
  PaginationOptions,

  // Weather
  MetarResponse,
  SkyCondition,
  TafResponse,
  TafForecast,
  WindsAloftResponse,
  WindsAloftLevel,
  PIREPReport,
  AirSigmetResponse,

  // Airports
  AirportType,
  Airport,
  AirportSearchOptions,
  AirportSearchByIcao,
  AirportSearchByIata,
  AirportTextSearchOptions,
  AirportLocationSearchOptions,
  AirportIpSearchOptions,

  // Airlines
  Airline,
  AirlineSearchOptions,
  AirlineSearchByIcao,
  AirlineSearchByIata,

  // Schedules
  ScheduledFlight,
  DeparturesOptions,
  ArrivalsOptions,

  // Flight status
  FlightStatus,
  FlightPosition,

  // ADS-B
  AircraftResponse,
  AircraftPosition,
  AdsbStatistics,
  AdsbHealth,
  AdsbAircraftOptions,

  // Aircraft database
  AircraftDetails,
  AircraftPhoto,
  AircraftDatabaseStats,
  AircraftByRegistrationOptions,
  AircraftByIcao24Options,

  // Charts
  ChartCategory,
  ChartSource,
  Chart,
  ChartsResponse,
  AirportChartsOptions,
  ChartsByCategoryOptions,

  // NOTAMs
  NOTAMEntry,

  // Delays
  FAADelay,

  // Distance
  DistancePoint,
  DistanceResponse,
  DistanceResultPoint,
  DistanceOptions,

  // ML
  FlightTimePrediction,
  FlightTimePredictionOptions,

  // Briefing
  AirportBriefing,
  FlightBriefingResponse,
  FlightBriefingOptions,
} from './types/index.js';
