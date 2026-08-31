import { describe, it, expect } from 'vitest';
import { generateMonthlyCohortRetentionMatrix } from '../utils/cohortRetentionEngine';

describe('Cohort Retention Engine Unit Tests', () => {
  it('generates retention decay rates and average LTV for cohorts', () => {
    const list = generateMonthlyCohortRetentionMatrix();
    expect(list.length).toBe(3);
    list.forEach(item => {
      expect(item.newCustomersCount).toBeGreaterThan(0);
      expect(item.averageCohortLtv).toBeGreaterThan(0);
    });
  });
});
