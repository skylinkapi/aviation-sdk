import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

import metar from './fixtures/metar.json';
import taf from './fixtures/taf.json';
import windsAloft from './fixtures/winds-aloft.json';
import pireps from './fixtures/pireps.json';
import airsigmet from './fixtures/airsigmet.json';
import airport from './fixtures/airport.json';
import airportsList from './fixtures/airports-list.json';
import airline from './fixtures/airline.json';
import schedules from './fixtures/schedules.json';
import flightStatus from './fixtures/flight-status.json';
import adsbAircraft from './fixtures/adsb-aircraft.json';
import adsbStatistics from './fixtures/adsb-statistics.json';
import adsbHealth from './fixtures/adsb-health.json';
import aircraftDetails from './fixtures/aircraft-details.json';
import aircraftDbStats from './fixtures/aircraft-db-stats.json';
import chartsSources from './fixtures/charts-sources.json';
import charts from './fixtures/charts.json';
import notams from './fixtures/notams.json';
import delays from './fixtures/delays.json';
import distance from './fixtures/distance.json';
import mlPrediction from './fixtures/ml-prediction.json';
import briefing from './fixtures/briefing.json';

const BASE = 'https://skylink-api.p.rapidapi.com';

export const handlers = [
  // Weather
  http.get(`${BASE}/weather/metar/:icao`, () => HttpResponse.json(metar)),
  http.get(`${BASE}/weather/taf/:icao`, () => HttpResponse.json(taf)),
  http.get(`${BASE}/weather/winds-aloft/:icao`, () => HttpResponse.json(windsAloft)),
  http.get(`${BASE}/weather/pireps/:icao`, () => HttpResponse.json(pireps)),
  http.get(`${BASE}/weather/airsigmet/:icao`, () => HttpResponse.json(airsigmet)),

  // Airports
  http.get(`${BASE}/airports/search`, ({ request }) => {
    const url = new URL(request.url);
    const icao = url.searchParams.get('icao');
    const iata = url.searchParams.get('iata');
    if (icao || iata) return HttpResponse.json(airport);
    return HttpResponse.json({ message: 'Bad request' }, { status: 400 });
  }),
  http.get(`${BASE}/airports/search/text`, () => HttpResponse.json(airportsList)),
  http.get(`${BASE}/airports/search/location`, () => HttpResponse.json(airportsList)),
  http.get(`${BASE}/airports/search/ip`, () => HttpResponse.json(airportsList)),

  // Airlines
  http.get(`${BASE}/airlines/search`, () => HttpResponse.json(airline)),

  // Schedules
  http.get(`${BASE}/schedules/departures`, () => HttpResponse.json(schedules)),
  http.get(`${BASE}/schedules/arrivals`, () => HttpResponse.json(schedules)),

  // Flight status
  http.get(`${BASE}/flight_status/:flightNumber`, () => HttpResponse.json(flightStatus)),

  // ADS-B
  http.get(`${BASE}/adsb/aircraft`, () => HttpResponse.json(adsbAircraft)),
  http.get(`${BASE}/adsb/aircraft/statistics`, () => HttpResponse.json(adsbStatistics)),
  http.get(`${BASE}/adsb/health`, () => HttpResponse.json(adsbHealth)),

  // Aircraft
  http.get(`${BASE}/aircraft/registration/:reg`, () => HttpResponse.json(aircraftDetails)),
  http.get(`${BASE}/aircraft/icao24/:hex`, () => HttpResponse.json(aircraftDetails)),
  http.get(`${BASE}/aircraft/database/stats`, () => HttpResponse.json(aircraftDbStats)),

  // Charts
  http.get(`${BASE}/charts/sources`, () => HttpResponse.json(chartsSources)),
  http.get(`${BASE}/charts/:icao/:category`, ({ params }) => {
    const cat = (params['category'] as string).toUpperCase();
    const filtered: typeof charts = {
      ...charts,
      charts: Object.fromEntries(
        Object.entries(charts.charts).filter(([k]) => k === cat)
      ) as typeof charts.charts,
    };
    return HttpResponse.json(filtered);
  }),
  http.get(`${BASE}/charts/:icao`, () => HttpResponse.json(charts)),

  // NOTAMs
  http.get(`${BASE}/notams/:icao`, () => HttpResponse.json(notams)),

  // Delays
  http.get(`${BASE}/delays/faa`, () => HttpResponse.json(delays)),
  http.get(`${BASE}/delays/faa/:icao`, () => HttpResponse.json(delays)),

  // Distance
  http.get(`${BASE}/distance`, () => HttpResponse.json(distance)),

  // ML
  http.get(`${BASE}/ml/flight-time`, () => HttpResponse.json(mlPrediction)),

  // Briefing
  http.get(`${BASE}/briefing/flight`, () => HttpResponse.json(briefing)),
];

export const server = setupServer(...handlers);
