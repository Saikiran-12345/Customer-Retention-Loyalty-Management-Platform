/**
 * Tier Downgrade Risk Evaluator Engine
 */

import { Customer } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface TierDowngradeRiskResult {
  customerId: string;
  customerName: string;
  currentTier: string;
  daysInactive: number;
  isDowngradeImminent: boolean;
  spendRequiredToMaintainTier: number;
  recommendedUrgentMessage: string;
}

/**
 * Identifies members at risk of losing current tier status due to inactivity
 */
export function evaluateTierDowngradeRisks(customers: Customer[]): TierDowngradeRiskResult[] {
  return customers.map(c => {
    const daysInactive = calculateDaysBetween(c.lastPurchaseDate);
    const isDowngradeImminent = daysInactive > 300 && c.loyaltyTier !== 'Bronze';
    const spendRequiredToMaintainTier = c.loyaltyTier === 'Gold' ? 350 : c.loyaltyTier === 'Platinum' ? 800 : 150;

    let recommendedUrgentMessage = 'Tier compliance in good standing.';
    if (isDowngradeImminent) {
      recommendedUrgentMessage = `Urgent alert: Spend $${spendRequiredToMaintainTier} within 30 days to retain ${c.loyaltyTier} tier perks!`;
    }

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      currentTier: c.loyaltyTier || 'Bronze',
      daysInactive,
      isDowngradeImminent,
      spendRequiredToMaintainTier,
      recommendedUrgentMessage,
    };
  });
}
