/**
 * Basic usage example for the SkyLink Aviation SDK.
 *
 * Run with: npx tsx examples/basic-usage.ts
 */

import { SkyLinkClient, SkyLinkError } from '../src/index.js';

const client = new SkyLinkClient({
  apiKey: process.env['SKYLINK_API_KEY'] ?? 'YOUR_API_KEY',
});

async function main() {
  try {
    // --- Weather ---
    console.log('Fetching METAR for KJFK...');
    const metar = await client.weather.metar('KJFK');
    console.log(`METAR: ${metar.raw}`);
    console.log(`Flight category: ${metar.flight_category ?? 'unknown'}`);

    // --- Airport lookup ---
    console.log('\nLooking up KJFK airport...');
    const airport = await client.airports.search({ icao: 'KJFK' });
    console.log(`Airport: ${airport.name} (${airport.icao}/${airport.iata ?? '?'})`);
    console.log(`Location: ${airport.coordinates.lat}, ${airport.coordinates.lon}`);

    // --- Flight status ---
    console.log('\nFetching status for UA100...');
    const status = await client.flightStatus.get('UA100');
    console.log(`Flight: ${status.flight_number} — ${status.status ?? 'unknown'}`);
    if (status.position) {
      console.log(
        `Position: ${status.position.coordinates.lat}, ${status.position.coordinates.lon} at ${status.position.altitude_ft ?? 'unknown'} ft`,
      );
    }

    // --- ADS-B tracking ---
    console.log('\nFetching aircraft near New York...');
    const aircraft = await client.adsb.aircraft({ lat: 40.71, lon: -74.0, radius: 50 });
    console.log(`Found ${aircraft.length} aircraft within 50nm of NYC`);

    // --- Distance calculation ---
    console.log('\nCalculating distance KJFK → EGLL...');
    const dist = await client.distance.calculate({
      origin_icao: 'KJFK',
      destination_icao: 'EGLL',
    });
    console.log(`Distance: ${dist.distance_nm} nm (${dist.distance_km ?? '?'} km)`);
  } catch (err) {
    if (err instanceof SkyLinkError) {
      console.error(`SkyLink API error [${err.code}]: ${err.message}`);
      if (err.isRateLimited() && err.retryAfter !== undefined) {
        console.error(`Retry after ${err.retryAfter} seconds`);
      }
    } else {
      throw err;
    }
  }
}

main().catch(console.error);
