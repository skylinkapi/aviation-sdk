import { BaseResource } from './base.js';
import type {
  ChartsResponse,
  ChartSource,
  ChartCategory,
  AirportChartsOptions,
  ChartsByCategoryOptions,
} from '../types/index.js';
import type { ICAOCode } from '../types/common.js';

/**
 * Charts resource — airport charts grouped by category (GEN, SID, STAR, APP).
 */
export class ChartsResource extends BaseResource {
  /**
   * Retrieves the list of available chart sources/providers.
   */
  async sources(): Promise<ChartSource[]> {
    const resp = await this.http.get<{ sources: ChartSource[] }>('/charts/sources');
    return resp.sources;
  }

  /**
   * Retrieves all available charts for a given airport, grouped by category.
   *
   * @param icao - 4-letter ICAO airport code
   * @param opts - Optional: override chart source
   *
   * @example
   * const result = await client.charts.forAirport('KJFK');
   * const approaches = result.charts.APP ?? [];
   */
  async forAirport(icao: ICAOCode, opts?: AirportChartsOptions): Promise<ChartsResponse> {
    return this.http.get<ChartsResponse>(`/charts/${icao.toUpperCase()}`, opts);
  }

  /**
   * Retrieves charts for a given airport filtered by category.
   *
   * @param icao - 4-letter ICAO airport code
   * @param category - Chart category: 'GEN', 'SID', 'STAR', or 'APP'
   * @param opts - Optional: override chart source
   *
   * @example
   * const result = await client.charts.byCategory('KJFK', 'APP');
   * const approaches = result.charts.APP ?? [];
   */
  async byCategory(
    icao: ICAOCode,
    category: ChartCategory,
    opts?: ChartsByCategoryOptions,
  ): Promise<ChartsResponse> {
    return this.http.get<ChartsResponse>(`/charts/${icao.toUpperCase()}/${category}`, opts);
  }
}
