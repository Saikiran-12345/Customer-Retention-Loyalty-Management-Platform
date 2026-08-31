import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyTierBenefitRulesService } from '../services/loyaltyTierBenefitRulesService';

describe('Loyalty Tier Benefit Rules Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded tier perks', () => {
    const list = loyaltyTierBenefitRulesService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new tier perk rule', () => {
    const perk = loyaltyTierBenefitRulesService.createPerk({
      perkTitle: 'Free Express Delivery',
      description: 'Free overnight delivery',
      requiredTier: 'Gold',
      perkType: 'free_shipping',
      isActive: true,
    });

    expect(perk.id).toBeDefined();
    expect(perk.requiredTier).toBe('Gold');
  });
});
