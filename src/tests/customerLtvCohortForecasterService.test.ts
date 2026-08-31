import { describe, it, expect } from 'vitest';
import { customerLtvCohortForecasterService } from '../services/customerLtvCohortForecasterService';

describe('Customer LTV Cohort Forecaster Service Unit Tests', () => {
  it('fetches 36-month LTV forecast points', () => {
    const list = customerLtvCohortForecasterService.get3YearForecast(85);
    expect(list.length).toBe(36);
    list.forEach(p => {
      expect(p.monthIndex).toBeGreaterThan(0);
      expect(p.projectedLoyaltyBoostedLtv).toBeGreaterThan(p.projectedOrganicLtv);
    });
  });
});
