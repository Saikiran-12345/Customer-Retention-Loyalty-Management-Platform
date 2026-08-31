/**
 * Loyalty Point Redemption Catalog Eligibility Engine
 */

import { Customer } from '../types';
import { PointRedemptionRule } from '../services/loyaltyPointRedemptionRuleService';

export interface RedemptionEligibilityStatus {
  ruleId: string;
  ruleTitle: string;
  pointsRequired: number;
  monetaryDiscountValue: number;
  isEligible: boolean;
  pointsNeeded: number;
  tierRequirementMet: boolean;
}

/**
 * Evaluates customer points balance and tier against point redemption rules
 */
export function evaluatePointRedemptionEligibility(
  customer: Customer,
  rules: PointRedemptionRule[]
): RedemptionEligibilityStatus[] {
  return rules.map(r => {
    const tierRequirementMet = r.eligibleTierList.includes(customer.loyaltyTier || 'Bronze');
    const isPointsSufficient = customer.loyaltyPoints >= r.pointsRequired;
    const isEligible = tierRequirementMet && isPointsSufficient;
    const pointsNeeded = Math.max(0, r.pointsRequired - customer.loyaltyPoints);

    return {
      ruleId: r.id,
      ruleTitle: r.ruleTitle,
      pointsRequired: r.pointsRequired,
      monetaryDiscountValue: r.monetaryDiscountValue,
      isEligible,
      pointsNeeded,
      tierRequirementMet,
    };
  });
}
