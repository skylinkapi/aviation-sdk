/**
 * ADS-B real-time tracking example.
 *
 * Demonstrates aircraft tracking by bounding box and radius,
 * with live position data.
 *
 * Run with: npx tsx examples/adsb-tracking.ts
 */

import { SkyLinkClient, SkyLinkError } from '../src/index.js';
import type { AircraftResponse } from '../src/index.js';

const client = new SkyLinkClient({
  apiKey: process.env['SKYLINK_API_KEY'] ?? 'YOUR_API_KEY',
});

function formatAircraft(ac: AircraftResponse): string {
  const callsign = ac.callsign?.trim() || ac.icao24;
  const alt = ac.position?.altitude_ft != null ? `${ac.position.altitude_ft} ft` : 'N/A';
  const spd = ac.position?.ground_speed_kts != null ? `${ac.position.ground_speed_kts} kts` : 'N/A';
  const type = ac.aircraft_type ?? '????';
  const reg = ac.registration ?? '?????';
  return `  ${callsign.padEnd(8)} ${type.padEnd(6)} ${reg.padEnd(8)} Alt: ${alt.padEnd(10)} Spd: ${spd}`;
}

async function main() {
  try {
    // 1. Track by radius around JFK
    console.log('=== Aircraft within 100nm of JFK ===');
    const byRadius = await client.adsb.aircraft({
      lat: 40.63972,
      lon: -73.77889,
      radius: 100,
    });
    console.log(`Found ${byRadius.length} aircraft\n`);
    const header = '  CALLSIGN TYPE   REG      ALTITUDE   SPEED';
    console.log(header);
    console.log('-'.repeat(header.length));
    for (const ac of byRadius.slice(0, 10)) {
      console.log(formatAircraft(ac));
    }

    // 2. Track by bounding box (northeastern USA)
    console.log('\n=== Aircraft over northeastern USA (bbox) ===');
    const byBbox = await client.adsb.aircraft({
      bbox: [38, -80, 47, -66],
    });
    console.log(`Found ${byBbox.length} aircraft`);

    // 3. ADS-B statistics
    console.log('\n=== ADS-B Feed Statistics ===');
    const stats = await client.adsb.statistics();
    console.log(`Total aircraft tracked: ${stats.aircraft_total?.toLocaleString() ?? 'N/A'}`);
    console.log(`With position:          ${stats.aircraft_with_position?.toLocaleString() ?? 'N/A'}`);
    console.log(`Messages/sec:           ${stats.messages_per_second?.toLocaleString() ?? 'N/A'}`);

    // 4. Health check
    const health = await client.adsb.health();
    console.log(`\nService status: ${health.status ?? 'unknown'} (healthy: ${health.healthy})`);
  } catch (err) {
    if (err instanceof SkyLinkError) {
      console.error(`API error [${err.code}]: ${err.message}`);
    } else {
      throw err;
    }
  }
}

main().catch(console.error);
