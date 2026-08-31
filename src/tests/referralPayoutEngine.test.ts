import { describe, it, expect } from 'vitest';
import { calculateReferralPayout } from '../utils/referralPayoutEngine';
import { DEFAULT_REFERRAL_RULES } from '../services/referralRewardRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Referral Payout Engine Unit Tests', () => {
  it('calculates referral bonus payouts for referrer and referee', () => {
    const list = calculateReferralPayout(INITIAL_CUSTOMERS[0], 100, DEFAULT_REFERRAL_RULES);
    expect(list.length).toBe(DEFAULT_REFERRAL_RULES.length);
    list.forEach(res => {
      expect(res.ruleId).toBeDefined();
      expect(typeof res.isEligible).toBe('boolean');
    });
  });
});
