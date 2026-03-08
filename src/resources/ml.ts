import { BaseResource } from './base.js';
import type { FlightTimePrediction, FlightTimePredictionOptions } from '../types/index.js';

/**
 * ML resource — machine learning–based flight time predictions.
 */
export class MlResource extends BaseResource {
  /**
   * Predicts the flight time between two airports using an ML model.
   *
   * @param opts - Origin (`from`), destination (`to`), and optional aircraft type
   *
   * @example
   * const pred = await client.ml.predictFlightTime({
   *   from: 'KJFK',
   *   to: 'EGLL',
   *   aircraft: 'B744',
   * });
   * console.log(`Estimated flight time: ${pred.predicted_duration_minutes} min`);
   */
  async predictFlightTime(opts: FlightTimePredictionOptions): Promise<FlightTimePrediction> {
    return this.http.get<FlightTimePrediction>('/ml/flight-time', opts);
  }
}
