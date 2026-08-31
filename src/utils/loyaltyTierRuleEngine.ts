/**
 * Loyalty Tier Qualification Expression Evaluator Engine
 */

import { Customer } from '../types';
import { AdvancedTierRule } from '../services/loyaltyTierRuleService';

export interface TierEvaluationResult {
  customerId: string;
  customerName: string;
  currentTier: string;
  evaluatedEligibleTier: string;
  isUpgradeEligible: boolean;
  isDowngradeRisk: boolean;
  nextTierName?: string;
  spendNeededToNextTier: number;
  ordersNeededToNextTier: number;
}

const TIER_HIERARCHY = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];

/**
 * Evaluates customer spend, order count, and points against tier qualification rules
 */
export function evaluateCustomerTierQualification(
  customer: Customer,
  rules: AdvancedTierRule[]
): TierEvaluationResult {
  const currentTierIndex = TIER_HIERARCHY.indexOf(customer.loyaltyTier || 'Bronze');
  
  let evaluatedEligibleTier = 'Bronze';
  for (let i = TIER_HIERARCHY.length - 1; i >= 0; i--) {
    const tName = TIER_HIERARCHY[i];
    const rule = rules.find(r => r.tierName === tName);
    if (rule && customer.totalSpend >= rule.minSpendThreshold && customer.totalPurchases >= rule.minOrdersThreshold) {
      evaluatedEligibleTier = tName;
      break;
    }
  }

  const evaluatedIndex = TIER_HIERARCHY.indexOf(evaluatedEligibleTier);
  const isUpgradeEligible = evaluatedIndex > currentTierIndex;
  const isDowngradeRisk = evaluatedIndex < currentTierIndex;

  const nextTierName = currentTierIndex < TIER_HIERARCHY.length - 1 ? TIER_HIERARCHY[currentTierIndex + 1] : undefined;
  const nextTierRule = rules.find(r => r.tierName === nextTierName);

  const spendNeededToNextTier = nextTierRule ? Math.max(0, nextTierRule.minSpendThreshold - customer.totalSpend) : 0;
  const ordersNeededToNextTier = nextTierRule ? Math.max(0, nextTierRule.minOrdersThreshold - customer.totalPurchases) : 0;

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    currentTier: customer.loyaltyTier,
    evaluatedEligibleTier,
    isUpgradeEligible,
    isDowngradeRisk,
    nextTierName,
    spendNeededToNextTier,
    ordersNeededToNextTier,
  };
}
