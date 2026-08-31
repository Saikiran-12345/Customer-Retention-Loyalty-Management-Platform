/**
 * Referral Payout & Bonus Evaluator Engine
 */

import { Customer } from '../types';
import { ReferralRewardRule } from '../services/referralRewardRuleService';

export interface ReferralPayoutResult {
  ruleId: string;
  ruleName: string;
  referrerBonusPoints: number;
  refereeDiscount: number;
  isEligible: boolean;
  ineligibilityReason?: string;
}

/**
 * Calculates referral bonus payouts for referrer and referee
 */
export function calculateReferralPayout(
  referrer: Customer,
  orderSubtotal: number,
  rules: ReferralRewardRule[]
): ReferralPayoutResult[] {
  return rules.map(rule => {
    if (!rule.isActive) {
      return {
        ruleId: rule.id,
        ruleName: rule.ruleName,
        referrerBonusPoints: 0,
        refereeDiscount: 0,
        isEligible: false,
        ineligibilityReason: 'Referral rule is inactive.',
      };
    }

    if (orderSubtotal < rule.minPurchaseRequired) {
      return {
        ruleId: rule.id,
        ruleName: rule.ruleName,
        referrerBonusPoints: 0,
        refereeDiscount: 0,
        isEligible: false,
        ineligibilityReason: `Order subtotal ($${orderSubtotal}) is below required minimum of $${rule.minPurchaseRequired}.`,
      };
    }

    return {
      ruleId: rule.id,
      ruleName: rule.ruleName,
      referrerBonusPoints: rule.referrerPointsBonus,
      refereeDiscount: rule.refereeDiscountAmount,
      isEligible: true,
    };
  });
}
