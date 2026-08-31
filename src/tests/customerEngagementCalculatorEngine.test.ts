import { describe, it, expect } from 'vitest';
import { calculateCustomerEngagementFactors } from '../utils/customerEngagementCalculatorEngine';
import { INITIAL_CUSTOMERS, INITIAL_PURCHASES } from '../constants/initialData';

describe('Customer Engagement Calculator Engine Unit Tests', () => {
  it('calculates sub-factor engagement scores for customer payload', () => {
    const factors = calculateCustomerEngagementFactors(INITIAL_CUSTOMERS[0], INITIAL_PURCHASES);
    expect(factors.compositeEngagementScore).toBeGreaterThanOrEqual(0);
    expect(factors.compositeEngagementScore).toBeLessThanOrEqual(100);
    expect(factors.engagementTier).toBeDefined();
  });
});
