import { describe, it, expect } from 'vitest';
import { calculateOptimalDiscountRecommendation } from '../utils/discountOptimizerEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Discount Optimizer Engine Unit Tests', () => {
  it('calculates optimal discount recommendation to maximize profit and conversion', () => {
    const res = calculateOptimalDiscountRecommendation(INITIAL_CUSTOMERS[0]);
    expect(res.recommendedDiscountPct).toBeGreaterThan(0);
    expect(res.projectedConversionProbabilityPct).toBeGreaterThan(0);
    expect(res.recommendedIncentiveType).toBeDefined();
  });
});
