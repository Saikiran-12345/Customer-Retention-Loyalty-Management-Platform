import { describe, it, expect, beforeEach } from 'vitest';
import { referralRewardRuleService } from '../services/referralRewardRuleService';

describe('Referral Reward Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches default referral reward rules', () => {
    const list = referralRewardRuleService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new referral incentive rule', () => {
    const rule = referralRewardRuleService.createRule({
      ruleName: '$20 Off Referral',
      referrerPointsBonus: 1000,
      refereeDiscountAmount: 20,
      minPurchaseRequired: 50,
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.referrerPointsBonus).toBe(1000);
  });
});
