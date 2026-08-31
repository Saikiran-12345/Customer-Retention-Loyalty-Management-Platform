import { describe, it, expect } from 'vitest';
import { calculateOrderPointsEarned } from '../utils/loyaltyPointMultiplierEngine';
import { INITIAL_TIER_MULTIPLIERS } from '../services/loyaltyTierMultiplierRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Loyalty Point Multiplier Engine Unit Tests', () => {
  it('calculates order points earned based on customer tier multiplier', () => {
    const res = calculateOrderPointsEarned(INITIAL_CUSTOMERS[0], 100, INITIAL_TIER_MULTIPLIERS, 1.0);
    expect(res.basePointsEarned).toBe(100);
    expect(res.totalPointsEarned).toBeGreaterThanOrEqual(100);
  });
});
