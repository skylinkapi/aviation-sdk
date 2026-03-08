# Changelog

All notable changes to `@skylink/aviation-sdk` will be documented in this file.

This project uses [Changesets](https://github.com/changesets/changesets) for versioning and changelog management.

## 1.0.0 — Initial Release

### Features

- **13 resource classes** covering all 29 SkyLink API v3 endpoints:
  - `weather` — METARs, TAFs, winds aloft, PIREPs, AIRMETs/SIGMETs
  - `airports` — search by code, text, location, or IP
  - `airlines` — airline database lookup
  - `schedules` — departure and arrival schedules
  - `flightStatus` — real-time flight tracking by flight number
  - `adsb` — live ADS-B aircraft tracking, statistics, and health
  - `aircraft` — aircraft database by registration or ICAO 24-bit address
  - `charts` — airport diagrams, approaches, departures, arrivals
  - `notams` — active NOTAMs for airports
  - `delays` — FAA ground delay programs and ground stops
  - `distance` — great-circle distance calculation
  - `ml` — ML-based flight time predictions
  - `briefing` — comprehensive pre-flight briefings
- Full TypeScript support with strict mode, exact optional properties, and discriminated union params
- Dual ESM + CJS build with `.d.ts` declarations
- Automatic retry with exponential backoff and jitter (configurable)
- `SkyLinkError` class with type predicates (`isRateLimited()`, `isUnauthorized()`, etc.)
- `Retry-After` header support on 429 responses
- Isomorphic (`ky` HTTP client works in Node.js 18+ and modern browsers)
