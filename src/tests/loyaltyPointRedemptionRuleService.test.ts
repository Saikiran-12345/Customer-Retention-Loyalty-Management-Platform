import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyPointRedemptionRuleService } from '../services/loyaltyPointRedemptionRuleService';

describe('Loyalty Point Redemption Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded point redemption catalog rules', () => {
    const list = loyaltyPointRedemptionRuleService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new point redemption rule', () => {
    const rule = loyaltyPointRedemptionRuleService.createRule({
      ruleTitle: '$100 Super Voucher',
      pointsRequired: 3000,
      monetaryDiscountValue: 100,
      conversionRatePerPoint: 0.033,
      minSubtotalRequirement: 200,
      eligibleTierList: ['Platinum', 'Diamond'],
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.pointsRequired).toBe(3000);
  });
});
