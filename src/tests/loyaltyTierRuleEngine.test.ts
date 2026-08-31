import { describe, it, expect } from 'vitest';
import { evaluateCustomerTierQualification } from '../utils/loyaltyTierRuleEngine';
import { INITIAL_ADVANCED_TIER_RULES } from '../services/loyaltyTierRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Loyalty Tier Rule Engine Unit Tests', () => {
  it('evaluates customer tier qualification thresholds', () => {
    const res = evaluateCustomerTierQualification(INITIAL_CUSTOMERS[0], INITIAL_ADVANCED_TIER_RULES);
    expect(res.customerId).toBe(INITIAL_CUSTOMERS[0].id);
    expect(res.evaluatedEligibleTier).toBeDefined();
  });
});
