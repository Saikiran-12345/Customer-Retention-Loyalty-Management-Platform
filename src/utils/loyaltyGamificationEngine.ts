/**
 * Loyalty Gamification Badge & Challenge Achievement Evaluator Engine
 */

import { Customer } from '../types';
import { GamificationBadge } from '../services/customerLoyaltyGamificationService';

export interface CustomerBadgeStatus {
  customerId: string;
  customerName: string;
  badgeId: string;
  badgeTitle: string;
  isUnlocked: boolean;
  progressPercentage: number;
  bonusPointsReward: number;
}

/**
 * Evaluates customer milestone metrics against active gamification badges
 */
export function evaluateCustomerBadges(
  customer: Customer,
  badges: GamificationBadge[]
): CustomerBadgeStatus[] {
  return badges.map(b => {
    let currentVal = 0;
    if (b.category === 'purchase_streak') currentVal = customer.totalPurchases;
    else if (b.category === 'vip_spender') currentVal = customer.totalSpend;
    else if (b.category === 'referral_champion') currentVal = Math.floor(customer.totalPurchases / 2);
    else if (b.category === 'csat_promoter') currentVal = customer.totalPurchases > 3 ? 2 : 1;

    const isUnlocked = currentVal >= b.requiredTargetValue;
    const progressPercentage = Math.min(100, Math.round((currentVal / b.requiredTargetValue) * 100));

    return {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      badgeId: b.id,
      badgeTitle: b.badgeTitle,
      isUnlocked,
      progressPercentage,
      bonusPointsReward: b.bonusPointsReward,
    };
  });
}
