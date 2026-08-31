/**
 * Tier Perk Eligibility Evaluator Engine
 */

import { Customer } from '../types';
import { TierPerkRule } from '../services/loyaltyTierBenefitRulesService';

export interface CustomerPerkStatus {
  perkId: string;
  perkTitle: string;
  requiredTier: string;
  isUnlocked: boolean;
  unlockedAtDate?: string;
  spendRequiredToNextTier: number;
}

const TIER_ORDER = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];

/**
 * Evaluates perk eligibility for a customer profile
 */
export function evaluateCustomerPerkEligibility(
  customer: Customer,
  perks: TierPerkRule[]
): CustomerPerkStatus[] {
  const currentTierIndex = TIER_ORDER.indexOf(customer.loyaltyTier || 'Bronze');

  return perks.map(perk => {
    const requiredTierIndex = TIER_ORDER.indexOf(perk.requiredTier);
    const isUnlocked = currentTierIndex >= requiredTierIndex;

    let spendRequiredToNextTier = 0;
    if (!isUnlocked) {
      if (perk.requiredTier === 'Silver') spendRequiredToNextTier = Math.max(0, 500 - customer.totalSpend);
      else if (perk.requiredTier === 'Gold') spendRequiredToNextTier = Math.max(0, 1500 - customer.totalSpend);
      else if (perk.requiredTier === 'Platinum') spendRequiredToNextTier = Math.max(0, 3000 - customer.totalSpend);
      else if (perk.requiredTier === 'Diamond') spendRequiredToNextTier = Math.max(0, 5000 - customer.totalSpend);
    }

    return {
      perkId: perk.id,
      perkTitle: perk.perkTitle,
      requiredTier: perk.requiredTier,
      isUnlocked,
      unlockedAtDate: isUnlocked ? customer.registrationDate : undefined,
      spendRequiredToNextTier,
    };
  });
}
