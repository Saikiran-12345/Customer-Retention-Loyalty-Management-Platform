import { describe, it, expect } from 'vitest';
import { evaluateCustomerPerkEligibility } from '../utils/tierPerkEligibilityEngine';
import { INITIAL_TIER_PERKS } from '../services/loyaltyTierBenefitRulesService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Tier Perk Eligibility Engine Unit Tests', () => {
  it('evaluates unlocked and locked tier perks for customer', () => {
    const res = evaluateCustomerPerkEligibility(INITIAL_CUSTOMERS[0], INITIAL_TIER_PERKS);
    expect(res.length).toBe(INITIAL_TIER_PERKS.length);
    res.forEach(item => {
      expect(item.perkTitle).toBeDefined();
      expect(typeof item.isUnlocked).toBe('boolean');
    });
  });
});
