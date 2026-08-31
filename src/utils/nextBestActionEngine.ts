/**
 * Customer Next-Best-Action Recommendation Engine
 */

import { Customer } from '../types';

export interface NextBestRecommendation {
  customerId: string;
  customerName: string;
  recommendedCategory: 'Loyalty Upgrade' | 'Win-Back Discount' | 'Feedback Survey' | 'Cross-Sell Bundle';
  recommendedHeadline: string;
  recommendedActionText: string;
  priorityScore: number;
}

/**
 * Recommends the single optimal next-best-action for each customer account
 */
export function generateNextBestActions(customers: Customer[]): NextBestRecommendation[] {
  return customers.map(c => {
    let recommendedCategory: NextBestRecommendation['recommendedCategory'] = 'Loyalty Upgrade';
    let recommendedHeadline = 'Upgrade to Silver Loyalty Tier';
    let recommendedActionText = 'Send spend incentive email to reach 500 points threshold.';
    let priorityScore = 75;

    if (c.churnRiskScore >= 60) {
      recommendedCategory = 'Win-Back Discount';
      recommendedHeadline = 'Dispatch $15 Store Credit Win-Back Code';
      recommendedActionText = 'Re-engage inactive customer before total churn.';
      priorityScore = 95;
    } else if (c.totalPurchases >= 5 && c.loyaltyTier === 'Bronze') {
      recommendedCategory = 'Loyalty Upgrade';
      recommendedHeadline = 'Fast-Track Tier Upgrade to Gold';
      recommendedActionText = 'Award 500 bonus points for order frequency.';
      priorityScore = 85;
    } else if (c.totalSpend >= 2000) {
      recommendedCategory = 'Cross-Sell Bundle';
      recommendedHeadline = 'Recommend Premium VIP Category Add-on';
      recommendedActionText = 'Present early access preview of upcoming collection.';
      priorityScore = 80;
    }

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      recommendedCategory,
      recommendedHeadline,
      recommendedActionText,
      priorityScore,
    };
  });
}
