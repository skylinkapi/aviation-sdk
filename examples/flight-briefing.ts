/**
 * Complete pre-flight briefing example.
 *
 * Demonstrates how to use the briefing resource for a comprehensive
 * weather and NOTAM overview before a flight.
 *
 * Run with: npx tsx examples/flight-briefing.ts
 */

import { SkyLinkClient, SkyLinkError } from '../src/index.js';

const client = new SkyLinkClient({
  apiKey: process.env['SKYLINK_API_KEY'] ?? 'YOUR_API_KEY',
  timeout: 60_000,
});

async function main() {
  const origin = 'KJFK';
  const destination = 'EGLL';

  console.log(`\n${'='.repeat(60)}`);
  console.log(`PRE-FLIGHT BRIEFING: ${origin} → ${destination}`);
  console.log('='.repeat(60));

  try {
    const briefing = await client.briefing.flight({
      origin,
      destination,
      alternates: ['EGKK', 'EGSS'],
      aircraft_type: 'B744',
    });

    // Origin briefing
    console.log(`\n--- ORIGIN: ${briefing.origin.icao} ---`);
    if (briefing.origin.metar) {
      console.log(`METAR: ${briefing.origin.metar.raw}`);
      console.log(`Category: ${briefing.origin.metar.flight_category ?? 'unknown'}`);
    }
    if (briefing.origin.notams && briefing.origin.notams.length > 0) {
      console.log(`NOTAMs: ${briefing.origin.notams.length} active`);
    } else {
      console.log('NOTAMs: None');
    }
    if (briefing.origin.delays && briefing.origin.delays.length > 0) {
      for (const delay of briefing.origin.delays) {
        console.log(`DELAY: ${delay.type ?? 'unknown'} — avg ${delay.avg_delay_minutes ?? '?'} min`);
      }
    }

    // Destination briefing
    console.log(`\n--- DESTINATION: ${briefing.destination.icao} ---`);
    if (briefing.destination.metar) {
      console.log(`METAR: ${briefing.destination.metar.raw}`);
      console.log(`Category: ${briefing.destination.metar.flight_category ?? 'unknown'}`);
    }
    if (briefing.destination.taf) {
      console.log(`TAF valid: ${briefing.destination.taf.valid_from ?? '?'} → ${briefing.destination.taf.valid_to ?? '?'}`);
    }

    // Route info
    console.log('\n--- ROUTE ---');
    if (briefing.distance_nm !== undefined) {
      console.log(`Distance: ${briefing.distance_nm} nm`);
    }
    if (briefing.estimated_duration_minutes !== undefined) {
      const hours = Math.floor(briefing.estimated_duration_minutes / 60);
      const mins = briefing.estimated_duration_minutes % 60;
      console.log(`Est. flight time: ${hours}h ${mins}m`);
    }

    // En-route hazards
    if (briefing.air_sigmets && briefing.air_sigmets.length > 0) {
      console.log(`\n⚠ ${briefing.air_sigmets.length} active AIRMET/SIGMET(s) along route`);
      for (const sig of briefing.air_sigmets) {
        console.log(`  ${sig.type}: ${sig.hazard ?? 'unknown'} — ${sig.area ?? 'unknown area'}`);
      }
    }
  } catch (err) {
    if (err instanceof SkyLinkError) {
      console.error(`API error [${err.code}]: ${err.message}`);
    } else {
      throw err;
    }
  }
}

main().catch(console.error);
