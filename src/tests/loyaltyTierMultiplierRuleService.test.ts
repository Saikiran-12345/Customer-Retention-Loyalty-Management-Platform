import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyTierMultiplierRuleService } from '../services/loyaltyTierMultiplierRuleService';

describe('Loyalty Tier Multiplier Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded tier multiplier rules', () => {
    const list = loyaltyTierMultiplierRuleService.getAll();
    expect(list.length).toBe(5);
  });

  it('updates tier point earning multiplier', () => {
    const rule = loyaltyTierMultiplierRuleService.updateMultiplier('Gold', 1.75);
    expect(rule?.tierMultiplier).toBe(1.75);
    expect(rule?.effectiveMultiplier).toBe(1.75);
  });
});
