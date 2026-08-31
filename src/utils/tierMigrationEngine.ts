/**
 * Loyalty Tier Migration & Upgrade/Downgrade Evaluation Engine
 */

import { Customer, LoyaltyTierName } from '../types';
import { LOYALTY_TIER_RULES } from './loyaltyRules';

export interface TierMigrationAuditRecord {
  customerId: string;
  customerName: string;
  previousTier: LoyaltyTierName;
  recommendedTier: LoyaltyTierName;
  migrationType: 'upgrade' | 'downgrade' | 'retained';
  totalSpend: number;
  spendThresholdNeeded: number;
  reason: string;
}

/**
 * Evaluates spend totals against tier rules to determine recommended loyalty tier migrations
 */
export function evaluateLoyaltyTierMigrations(customers: Customer[]): TierMigrationAuditRecord[] {
  return customers.map(customer => {
    let recommendedTier: LoyaltyTierName = 'Bronze';

    if (customer.totalSpend >= 5000) recommendedTier = 'Diamond';
    else if (customer.totalSpend >= 2500) recommendedTier = 'Platinum';
    else if (customer.totalSpend >= 1000) recommendedTier = 'Gold';
    else if (customer.totalSpend >= 250) recommendedTier = 'Silver';

    const currentRule = LOYALTY_TIER_RULES.find(r => r.name === customer.loyaltyTier) || LOYALTY_TIER_RULES[0];
    const recRule = LOYALTY_TIER_RULES.find(r => r.name === recommendedTier) || LOYALTY_TIER_RULES[0];

    let migrationType: TierMigrationAuditRecord['migrationType'] = 'retained';
    let reason = `Total spend of $${customer.totalSpend.toFixed(2)} maintains ${customer.loyaltyTier} status.`;

    if (recRule.minSpend > currentRule.minSpend) {
      migrationType = 'upgrade';
      reason = `Total spend of $${customer.totalSpend.toFixed(2)} qualifies for automatic upgrade to ${recommendedTier}.`;
    } else if (recRule.minSpend < currentRule.minSpend) {
      migrationType = 'downgrade';
      reason = `Total spend of $${customer.totalSpend.toFixed(2)} is below the minimum threshold for ${customer.loyaltyTier}.`;
    }

    return {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      previousTier: customer.loyaltyTier,
      recommendedTier,
      migrationType,
      totalSpend: customer.totalSpend,
      spendThresholdNeeded: recRule.minSpend,
      reason,
    };
  });
}
