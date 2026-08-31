/**
 * Dynamic Point Earning Multiplier Calculation Engine
 */

import { Customer } from '../types';
import { TierMultiplierRule } from '../services/loyaltyTierMultiplierRuleService';

export interface PointCalculationBreakdown {
  orderSubtotal: number;
  basePointsEarned: number;
  tierMultiplierApplied: number;
  promoMultiplierApplied: number;
  totalPointsEarned: number;
}

/**
 * Calculates total points earned on purchase based on tier multipliers and active promos
 */
export function calculateOrderPointsEarned(
  customer: Customer,
  orderSubtotal: number,
  multipliers: TierMultiplierRule[],
  activePromoMultiplier: number = 1.0
): PointCalculationBreakdown {
  const tierRule = multipliers.find(m => m.tierName === customer.loyaltyTier) || multipliers[0];
  const tierMultiplierApplied = tierRule ? tierRule.effectiveMultiplier : 1.0;

  const basePointsEarned = Math.floor(orderSubtotal);
  const totalPointsEarned = Math.floor(basePointsEarned * tierMultiplierApplied * activePromoMultiplier);

  return {
    orderSubtotal,
    basePointsEarned,
    tierMultiplierApplied,
    promoMultiplierApplied: activePromoMultiplier,
    totalPointsEarned,
  };
}
