import { describe, it, expect, beforeEach } from 'vitest';
import { tierBenefitsService } from '../services/tierBenefitsService';

describe('Tier Benefits Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches tier benefits for Gold tier', () => {
    const goldBenefits = tierBenefitsService.getBenefitsByTier('Gold');
    expect(goldBenefits.length).toBeGreaterThan(0);
  });

  it('adds custom perk benefit to Silver tier', () => {
    const perk = tierBenefitsService.addBenefit('Silver', 'Free Birthday Gift', 'Receive free product gift', 'discount');
    expect(perk.id).toBeDefined();
    const updatedSilver = tierBenefitsService.getBenefitsByTier('Silver');
    expect(updatedSilver.some(b => b.perkTitle === 'Free Birthday Gift')).toBe(true);
  });
});
