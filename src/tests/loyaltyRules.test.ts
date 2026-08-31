import { describe, it, expect } from 'vitest';
import {
  calculateLoyaltyTier,
  calculateEarnedPoints,
  calculateTierProgress,
} from '../utils/loyaltyRules';

describe('Loyalty Rules Engine Unit Tests', () => {
  it('calculates loyalty tiers accurately from spend and points', () => {
    expect(calculateLoyaltyTier(200, 200)).toBe('Bronze');
    expect(calculateLoyaltyTier(600, 600)).toBe('Silver');
    expect(calculateLoyaltyTier(2000, 2000)).toBe('Gold');
    expect(calculateLoyaltyTier(5000, 5000)).toBe('Platinum');
    expect(calculateLoyaltyTier(12000, 12000)).toBe('Diamond');
  });

  it('computes earned points using tier multipliers', () => {
    // Bronze = 1.0x
    expect(calculateEarnedPoints(100, 'Bronze')).toBe(100);
    // Silver = 1.25x
    expect(calculateEarnedPoints(100, 'Silver')).toBe(125);
    // Gold = 1.5x
    expect(calculateEarnedPoints(100, 'Gold')).toBe(150);
    // Diamond = 2.0x
    expect(calculateEarnedPoints(100, 'Diamond')).toBe(200);
  });

  it('calculates progress percentage towards next tier', () => {
    const progress = calculateTierProgress(1000, 'Silver');
    expect(progress.nextTierName).toBe('Gold');
    expect(progress.spendNeeded).toBe(500); // 1500 - 1000
    expect(progress.progressPercentage).toBe(50);
  });
});
