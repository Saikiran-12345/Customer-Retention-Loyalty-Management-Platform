/**
 * Advocate Referral Tier Evaluator Engine
 */

import { ReferralIncentiveTier } from '../services/referralIncentiveTierService';

export interface AdvocateTierMatch {
  advocateName: string;
  successfulReferralsCount: number;
  matchedTierName: string;
  referrerBonusPoints: number;
  refereeDiscountPct: number;
}

/**
 * Matches advocate referral count to tiered bonus rewards
 */
export function evaluateAdvocateTiers(
  advocateName: string,
  referralsCount: number,
  tiers: ReferralIncentiveTier[]
): AdvocateTierMatch {
  const sortedTiers = [...tiers].sort((a, b) => b.minSuccessfulReferrals - a.minSuccessfulReferrals);
  const matched = sortedTiers.find(t => referralsCount >= t.minSuccessfulReferrals) || sortedTiers[sortedTiers.length - 1];

  return {
    advocateName,
    successfulReferralsCount: referralsCount,
    matchedTierName: matched ? matched.tierName : 'Standard Advocate',
    referrerBonusPoints: matched ? matched.referrerBonusPoints : 100,
    refereeDiscountPct: matched ? matched.refereeDiscountPct : 10,
  };
}
