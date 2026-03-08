# @skylink/aviation-sdk

[![CI](https://github.com/skylinkapi/aviation-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/skylinkapi/aviation-sdk/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@skylink/aviation-sdk.svg)](https://www.npmjs.com/package/@skylink/aviation-sdk)
[![npm downloads](https://img.shields.io/npm/dm/@skylink/aviation-sdk.svg)](https://www.npmjs.com/package/@skylink/aviation-sdk)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![codecov](https://codecov.io/gh/skylinkapi/aviation-sdk/branch/main/graph/badge.svg)](https://codecov.io/gh/skylinkapi/aviation-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Official TypeScript/JavaScript SDK for the [SkyLink Aviation API](https://skylinkapi.com) — real-time flight data, weather, ADS-B tracking, airport charts, and more.

## Features

- **Full TypeScript support** — strict mode, exact optional properties, discriminated unions
- **13 resource classes** covering all 29 API endpoints
- **Dual ESM + CJS build** — works in Node.js 18+, Deno, Bun, and modern browsers
- **Automatic retry** with exponential backoff and jitter (configurable)
- **Structured errors** — `SkyLinkError` with type predicates and `Retry-After` support
- **Isomorphic** — the same code runs on server and client

## Installation

```bash
npm install @skylink/aviation-sdk
# or
yarn add @skylink/aviation-sdk
# or
pnpm add @skylink/aviation-sdk
```

## Quick Start

Get your RapidAPI key at [rapidapi.com/skylink/api/skylink-api](https://rapidapi.com/skylink/api/skylink-api).

```typescript
import { SkyLinkClient } from '@skylink/aviation-sdk';

const client = new SkyLinkClient({
  apiKey: process.env.SKYLINK_API_KEY!,
});

// Get the latest METAR for JFK
const metar = await client.weather.metar('KJFK');
console.log(metar.raw); // "KJFK 011851Z 27015KT 10SM FEW040 BKN250 22/12 A2996"

// Track live aircraft near New York
const aircraft = await client.adsb.aircraft({ lat: 40.71, lon: -74.00, radius: 100 });
console.log(`${aircraft.length} aircraft tracked`);

// Pre-flight briefing
const briefing = await client.briefing.flight({
  origin: 'KJFK',
  destination: 'EGLL',
  alternates: ['EGKK'],
  aircraft_type: 'B744',
});
```

## Resources & Methods

### `client.weather`

| Method | Description | Endpoint |
|---|---|---|
| `metar(icao, opts?)` | Latest METAR observation | `GET /weather/metar/{icao}` |
| `taf(icao, opts?)` | Terminal Aerodrome Forecast | `GET /weather/taf/{icao}` |
| `windsAloft(icao, opts?)` | Winds aloft forecast | `GET /weather/winds-aloft/{icao}` |
| `pireps(icao, opts?)` | Pilot Weather Reports | `GET /weather/pireps/{icao}` |
| `airSigmet(icao, opts?)` | AIRMETs and SIGMETs | `GET /weather/airsigmet/{icao}` |

### `client.airports`

| Method | Description | Endpoint |
|---|---|---|
| `search({ icao } \| { iata })` | Lookup by ICAO or IATA code | `GET /airports/search` |
| `searchText(q, opts?)` | Free-text search | `GET /airports/search/text` |
| `searchByLocation(opts)` | Nearest airports to coordinates | `GET /airports/search/location` |
| `searchByIp(opts?)` | Nearest airports to an IP address | `GET /airports/search/ip` |

### `client.airlines`

| Method | Description | Endpoint |
|---|---|---|
| `search(opts)` | Search by ICAO code, IATA code, or name | `GET /airlines/search` |

### `client.schedules`

| Method | Description | Endpoint |
|---|---|---|
| `departures(opts)` | Scheduled departures for an airport | `GET /schedules/departures` |
| `arrivals(opts)` | Scheduled arrivals for an airport | `GET /schedules/arrivals` |

### `client.flightStatus`

| Method | Description | Endpoint |
|---|---|---|
| `get(flightNumber)` | Real-time status by flight number | `GET /flight_status/{flight_number}` |

### `client.adsb`

| Method | Description | Endpoint |
|---|---|---|
| `aircraft(opts?)` | Live tracked aircraft (bbox/radius filter) | `GET /adsb/aircraft` |
| `statistics()` | Feed statistics | `GET /adsb/aircraft/statistics` |
| `health()` | Service health status | `GET /adsb/health` |

### `client.aircraft`

| Method | Description | Endpoint |
|---|---|---|
| `byRegistration(reg, opts?)` | Lookup by tail number | `GET /aircraft/registration/{reg}` |
| `byIcao24(hex, opts?)` | Lookup by ICAO 24-bit address | `GET /aircraft/icao24/{hex}` |
| `databaseStats()` | Database statistics | `GET /aircraft/database/stats` |

### `client.charts`

| Method | Description | Endpoint |
|---|---|---|
| `sources()` | Available chart providers | `GET /charts/sources` |
| `forAirport(icao, opts?)` | All charts for an airport | `GET /charts/{icao}` |
| `byCategory(icao, category, opts?)` | Charts filtered by category | `GET /charts/{icao}/{category}` |

### `client.notams`

| Method | Description | Endpoint |
|---|---|---|
| `forAirport(icao)` | Active NOTAMs for an airport | `GET /notams/{icao}` |

### `client.delays`

| Method | Description | Endpoint |
|---|---|---|
| `faaDelays()` | All active FAA delay programs | `GET /delays/faa` |
| `faaDelaysForAirport(icao)` | FAA delays for a specific airport | `GET /delays/faa/{icao}` |

### `client.distance`

| Method | Description | Endpoint |
|---|---|---|
| `calculate(opts)` | Great-circle distance between two points | `GET /distance` |

### `client.ml`

| Method | Description | Endpoint |
|---|---|---|
| `predictFlightTime(opts)` | ML-based flight time prediction | `GET /ml/flight-time` |

### `client.briefing`

| Method | Description | Endpoint |
|---|---|---|
| `flight(opts)` | Comprehensive pre-flight briefing | `GET /briefing/flight` |

## Client Configuration

```typescript
const client = new SkyLinkClient({
  apiKey: 'YOUR_RAPIDAPI_KEY',     // required
  timeout: 30_000,                  // ms, default: 30_000
  retry: {
    maxRetries: 3,                  // default: 3
    baseDelay: 500,                 // ms, default: 500
    maxDelay: 30_000,               // ms, default: 30_000
    retryOn: [429, 500, 502, 503, 504], // default
  },
});
```

## Error Handling

All API and network errors are thrown as `SkyLinkError` instances:

```typescript
import { SkyLinkClient, SkyLinkError } from '@skylink/aviation-sdk';

try {
  const metar = await client.weather.metar('KJFK');
} catch (err) {
  if (err instanceof SkyLinkError) {
    console.error(`Error code: ${err.code}`);    // 'UNAUTHORIZED' | 'NOT_FOUND' | 'RATE_LIMITED' | ...
    console.error(`HTTP status: ${err.status}`); // 401, 404, 429, etc.
    console.error(`Message: ${err.message}`);

    if (err.isRateLimited()) {
      console.log(`Retry after ${err.retryAfter ?? '?'} seconds`);
    }
    if (err.isUnauthorized()) {
      console.log('Check your API key');
    }
    if (err.isNetworkError()) {
      console.log('Network connectivity issue');
    }
  }
}
```

### Error codes

| Code | HTTP status | Description |
|---|---|---|
| `UNAUTHORIZED` | 401, 403 | Invalid or missing API key |
| `NOT_FOUND` | 404 | Resource not found |
| `RATE_LIMITED` | 429 | Rate limit exceeded |
| `BAD_REQUEST` | 400–499 | Invalid parameters |
| `SERVER_ERROR` | 500–599 | SkyLink server error |
| `NETWORK_ERROR` | — | DNS/connection failure |

## ADS-B Bounding Box

The `bbox` parameter is a `[minLat, minLon, maxLat, maxLon]` tuple serialized automatically:

```typescript
// Track all aircraft over the northeastern USA
const aircraft = await client.adsb.aircraft({
  bbox: [38, -80, 47, -66],
});
```

## TypeScript Usage

All types are exported from the package root:

```typescript
import type {
  MetarResponse,
  Airport,
  AircraftResponse,
  FlightBriefingResponse,
  SkyLinkErrorCode,
  // ... all 40+ types
} from '@skylink/aviation-sdk';
```

Discriminated union params prevent invalid calls at compile time:

```typescript
// ✅ Valid — exactly one of icao/iata
await client.airports.search({ icao: 'KJFK' });
await client.airports.search({ iata: 'JFK' });

// ❌ TypeScript error — both or neither provided
await client.airports.search({});            // Error
await client.airports.search({ icao: 'KJFK', iata: 'JFK' }); // Error
```

## Examples

See the [`examples/`](./examples) directory:

- [`basic-usage.ts`](./examples/basic-usage.ts) — weather, airport lookup, flight status, ADS-B, distance
- [`flight-briefing.ts`](./examples/flight-briefing.ts) — comprehensive pre-flight briefing
- [`adsb-tracking.ts`](./examples/adsb-tracking.ts) — live aircraft tracking with statistics

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © SkyLink Aviation
