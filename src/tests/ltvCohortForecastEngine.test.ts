import { describe, it, expect } from 'vitest';
import { generate3YearLtvCohortForecast } from '../utils/ltvCohortForecastEngine';

describe('LTV Cohort Forecast Engine Unit Tests', () => {
  it('generates 36-month organic vs loyalty boosted LTV projection points', () => {
    const res = generate3YearLtvCohortForecast(100);
    expect(res.length).toBe(36);
    expect(res[35].projectedLoyaltyBoostedLtv).toBeGreaterThan(res[35].projectedOrganicLtv);
    expect(res[35].cumulativeNetProfit).toBeGreaterThan(0);
  });
});
