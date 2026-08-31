/**
 * Business rules engine for loyalty tier progress, point multipliers, and reward eligibility
 */

import { Customer, LoyaltyTierName, LoyaltyTierRule } from '../types';

export const LOYALTY_TIER_RULES: LoyaltyTierRule[] = [
  {
    name: 'Bronze',
    minSpend: 0,
    minPoints: 0,
    pointsMultiplier: 1.0,
    colorHex: '#cd7f32',
    discountPercentage: 0,
    benefits: ['Standard points earn rate (1x)', 'Birthday discount token'],
  },
  {
    name: 'Silver',
    minSpend: 500,
    minPoints: 500,
    pointsMultiplier: 1.25,
    colorHex: '#c0c0c0',
    discountPercentage: 5,
    benefits: ['1.25x Points multiplier', '5% Off storewide', 'Free standard shipping'],
  },
  {
    name: 'Gold',
    minSpend: 1500,
    minPoints: 1500,
    pointsMultiplier: 1.5,
    colorHex: '#ffd700',
    discountPercentage: 10,
    benefits: ['1.5x Points multiplier', '10% Off storewide', 'Priority customer support', 'Early access to sales'],
  },
  {
    name: 'Platinum',
    minSpend: 4000,
    minPoints: 4000,
    pointsMultiplier: 1.75,
    colorHex: '#e5e4e2',
    discountPercentage: 15,
    benefits: ['1.75x Points multiplier', '15% Off storewide', 'Dedicated account manager', 'Free express shipping'],
  },
  {
    name: 'Diamond',
    minSpend: 10000,
    minPoints: 10000,
    pointsMultiplier: 2.0,
    colorHex: '#b9f2ff',
    discountPercentage: 20,
    benefits: ['2x Points multiplier', '20% Off storewide', 'Exclusive VIP events', 'Custom reward redemptions'],
  },
];

/**
 * Determine customer loyalty tier based on total spend and total points earned
 */
export function calculateLoyaltyTier(totalSpend: number, totalPointsEarned: number): LoyaltyTierName {
  if (totalSpend >= 10000 || totalPointsEarned >= 10000) return 'Diamond';
  if (totalSpend >= 4000 || totalPointsEarned >= 4000) return 'Platinum';
  if (totalSpend >= 1500 || totalPointsEarned >= 1500) return 'Gold';
  if (totalSpend >= 500 || totalPointsEarned >= 500) return 'Silver';
  return 'Bronze';
}

/**
 * Get Tier rules object by tier name
 */
export function getTierRule(tierName: LoyaltyTierName): LoyaltyTierRule {
  return LOYALTY_TIER_RULES.find(t => t.name === tierName) || LOYALTY_TIER_RULES[0];
}

/**
 * Calculate progress percentage towards next loyalty tier
 */
export function calculateTierProgress(totalSpend: number, currentTierName: LoyaltyTierName): {
  nextTierName: LoyaltyTierName | null;
  currentSpend: number;
  targetSpend: number;
  spendNeeded: number;
  progressPercentage: number;
} {
  const currentIndex = LOYALTY_TIER_RULES.findIndex(t => t.name === currentTierName);
  if (currentIndex === -1 || currentIndex === LOYALTY_TIER_RULES.length - 1) {
    return {
      nextTierName: null,
      currentSpend: totalSpend,
      targetSpend: totalSpend,
      spendNeeded: 0,
      progressPercentage: 100,
    };
  }

  const currentRule = LOYALTY_TIER_RULES[currentIndex];
  const nextRule = LOYALTY_TIER_RULES[currentIndex + 1];
  const spendRange = nextRule.minSpend - currentRule.minSpend;
  const currentTierSpend = Math.max(0, totalSpend - currentRule.minSpend);
  const progressPercentage = Math.min(100, Math.max(0, (currentTierSpend / spendRange) * 100));

  return {
    nextTierName: nextRule.name,
    currentSpend: totalSpend,
    targetSpend: nextRule.minSpend,
    spendNeeded: Math.max(0, nextRule.minSpend - totalSpend),
    progressPercentage: Math.round(progressPercentage),
  };
}

/**
 * Calculate points earned from order amount and tier multiplier
 */
export function calculateEarnedPoints(
  orderAmount: number,
  tierName: LoyaltyTierName,
  baseRate: number = 1
): number {
  if (orderAmount <= 0) return 0;
  const rule = getTierRule(tierName);
  const earned = orderAmount * baseRate * rule.pointsMultiplier;
  return Math.floor(earned);
}
