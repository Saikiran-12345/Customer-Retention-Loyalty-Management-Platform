/**
 * 3-Year Customer LTV Projection Service
 */

import { generate3YearLtvCohortForecast, LtvCohortForecastPoint } from '../utils/ltvCohortForecastEngine';

export class CustomerLtvCohortForecasterService {
  get3YearForecast(baselineMonthlySpend: number = 85.0): LtvCohortForecastPoint[] {
    return generate3YearLtvCohortForecast(baselineMonthlySpend);
  }
}

export const customerLtvCohortForecasterService = new CustomerLtvCohortForecasterService();
