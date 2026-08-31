/**
 * Next-Best-Action & Personalization Recommendation Engine
 */

import { Customer, Reward } from '../types';

export interface NextBestActionRecommendation {
  type: 'winback_offer' | 'tier_upgrade_nudge' | 'reward_redemption' | 'csat_survey' | 'cross_sell';
  title: string;
  description: string;
  actionText: string;
  priorityScore: number; // 0 - 100
}

/**
 * Evaluates a customer profile and returns personalized Next-Best-Action recommendations
 */
export function generateNextBestActions(
  customer: Customer,
  availableRewards: Reward[]
): NextBestActionRecommendation[] {
  const recommendations: NextBestActionRecommendation[] = [];

  // 1. High Churn Risk Action
  if (customer.churnRiskScore >= 60) {
    recommendations.push({
      type: 'winback_offer',
      title: 'Urgent Win-Back Outreach',
      description: `Customer is at high churn risk (${customer.churnRiskScore}/100). Send 15% win-back coupon code.`,
      actionText: 'Send Win-Back Offer',
      priorityScore: 95,
    });
  }

  // 2. Unused Loyalty Points Action
  const eligibleReward = availableRewards.find(r => customer.loyaltyPoints >= r.pointsRequired);
  if (eligibleReward) {
    recommendations.push({
      type: 'reward_redemption',
      title: 'Prompt Reward Redemption',
      description: `Customer has ${customer.loyaltyPoints} pts and qualifies for "${eligibleReward.title}".`,
      actionText: 'Redeem Reward',
      priorityScore: 80,
    });
  }

  // 3. Tier Upgrade Nudge Action
  if (customer.loyaltyTier !== 'Diamond' && customer.totalSpend >= 800) {
    recommendations.push({
      type: 'tier_upgrade_nudge',
      title: 'Loyalty Tier Upgrade Opportunity',
      description: `Customer is close to upgrading tier. Offer double points on next purchase.`,
      actionText: 'Send Tier Nudge',
      priorityScore: 70,
    });
  }

  return recommendations.sort((a, b) => b.priorityScore - a.priorityScore);
}
