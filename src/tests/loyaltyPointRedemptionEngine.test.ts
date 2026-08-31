import { describe, it, expect } from 'vitest';
import { evaluatePointRedemptionEligibility } from '../utils/loyaltyPointRedemptionEngine';
import { INITIAL_REDEMPTION_RULES } from '../services/loyaltyPointRedemptionRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Loyalty Point Redemption Engine Unit Tests', () => {
  it('evaluates customer eligibility for point redemption rules', () => {
    const list = evaluatePointRedemptionEligibility(INITIAL_CUSTOMERS[0], INITIAL_REDEMPTION_RULES);
    expect(list.length).toBe(INITIAL_REDEMPTION_RULES.length);
    list.forEach(res => {
      expect(res.ruleId).toBeDefined();
      expect(typeof res.isEligible).toBe('boolean');
    });
  });
});
