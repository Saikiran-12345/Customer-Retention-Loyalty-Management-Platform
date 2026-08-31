import { describe, it, expect } from 'vitest';
import { calculateDiscountRecommendations } from '../utils/discountStrategyEngine';
import { INITIAL_CUSTOMERS, INITIAL_PURCHASES } from '../constants/initialData';

describe('Discount Strategy Engine Unit Tests', () => {
  it('calculates optimal discount percentages and incentive types', () => {
    const recs = calculateDiscountRecommendations(INITIAL_CUSTOMERS, INITIAL_PURCHASES);
    expect(recs.length).toBe(INITIAL_CUSTOMERS.length);
    recs.forEach(r => {
      expect(r.recommendedDiscountPct).toBeGreaterThan(0);
      expect(r.reasoning).toBeDefined();
    });
  });
});
