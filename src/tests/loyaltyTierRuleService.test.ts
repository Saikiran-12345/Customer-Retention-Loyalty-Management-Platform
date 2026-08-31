import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyTierRuleService } from '../services/loyaltyTierRuleService';

describe('Loyalty Tier Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded advanced tier rules', () => {
    const list = loyaltyTierRuleService.getAll();
    expect(list.length).toBe(5);
  });

  it('updates advanced tier qualification rule', () => {
    const updated = loyaltyTierRuleService.updateRule('atr-2', { minSpendThreshold: 600 });
    expect(updated?.minSpendThreshold).toBe(600);
  });
});
