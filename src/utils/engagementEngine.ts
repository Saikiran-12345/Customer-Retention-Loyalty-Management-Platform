/**
 * Engagement score computation engine
 */

import { Customer, EngagementScoreBreakdown } from '../types';
import { calculateDaysBetween } from './retentionEngine';

/**
 * Calculates multi-factor engagement score breakdown (0 - 100)
 */
export function calculateEngagementBreakdown(customer: Customer): EngagementScoreBreakdown {
  // 1. Purchase Score (max 35)
  let purchaseScore = 0;
  if (customer.totalPurchases >= 10) purchaseScore = 35;
  else if (customer.totalPurchases >= 5) purchaseScore = 28;
  else if (customer.totalPurchases >= 2) purchaseScore = 20;
  else if (customer.totalPurchases === 1) purchaseScore = 10;

  // 2. Recency Activity Score (max 25)
  const daysSinceActivity = calculateDaysBetween(customer.lastActivityDate);
  let activityScore = 0;
  if (daysSinceActivity <= 7) activityScore = 25;
  else if (daysSinceActivity <= 14) activityScore = 20;
  else if (daysSinceActivity <= 30) activityScore = 15;
  else if (daysSinceActivity <= 60) activityScore = 8;
  else activityScore = 2;

  // 3. Loyalty Participation Score (max 20)
  let loyaltyScore = 0;
  if (customer.totalPointsRedeemed > 0) loyaltyScore += 10;
  if (customer.totalPointsEarned >= 500) loyaltyScore += 10;
  else if (customer.totalPointsEarned > 0) loyaltyScore += 5;

  // 4. Feedback & CSAT Score (max 20)
  let feedbackScore = 10;
  if (customer.satisfactionRating) {
    feedbackScore = Math.round((customer.satisfactionRating / 5) * 20);
  }

  const totalScore = Math.min(100, Math.max(0, purchaseScore + activityScore + loyaltyScore + feedbackScore));

  let tierLabel: EngagementScoreBreakdown['tierLabel'] = 'Dormant';
  if (totalScore >= 75) tierLabel = 'High Engagement';
  else if (totalScore >= 50) tierLabel = 'Moderate Engagement';
  else if (totalScore >= 25) tierLabel = 'Low Engagement';

  return {
    purchaseScore,
    activityScore,
    feedbackScore,
    loyaltyScore,
    responsivenessScore: Math.round(activityScore * 0.4),
    totalScore,
    tierLabel,
  };
}
