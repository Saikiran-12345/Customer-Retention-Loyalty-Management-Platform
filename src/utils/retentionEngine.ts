/**
 * Retention and Churn Risk calculation engine
 */

import { Customer, ChurnRiskLevel, CustomerRetentionProfile, RetentionRiskFactor } from '../types';

/**
 * Calculates days between two date strings (or today if target date is null/undefined)
 */
export function calculateDaysBetween(startDateStr: string | null | undefined, endDateStr?: string): number {
  if (!startDateStr) return 999;
  const start = new Date(startDateStr).getTime();
  const end = endDateStr ? new Date(endDateStr).getTime() : new Date().getTime();
  if (isNaN(start) || isNaN(end)) return 999;
  const diffTime = Math.abs(end - start);
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Evaluates comprehensive Churn Risk score (0-100) and identifies specific risk factors
 */
export function evaluateCustomerRetentionProfile(customer: Customer): CustomerRetentionProfile {
  const daysSincePurchase = calculateDaysBetween(customer.lastPurchaseDate);
  const daysSinceActivity = calculateDaysBetween(customer.lastActivityDate);

  const riskFactors: RetentionRiskFactor[] = [];
  let totalScore = 0;

  // Factor 1: Purchase Inactivity (Weight 40%)
  let purchaseInactivityScore = 0;
  if (daysSincePurchase > 180) {
    purchaseInactivityScore = 100;
    riskFactors.push({
      factor: 'Extended Purchase Inactivity',
      weight: 0.4,
      score: 100,
      description: `No purchase in ${daysSincePurchase} days`,
    });
  } else if (daysSincePurchase > 90) {
    purchaseInactivityScore = 70;
    riskFactors.push({
      factor: 'Moderate Purchase Inactivity',
      weight: 0.4,
      score: 70,
      description: `No purchase in ${daysSincePurchase} days`,
    });
  } else if (daysSincePurchase > 45) {
    purchaseInactivityScore = 40;
  } else {
    purchaseInactivityScore = 10;
  }
  totalScore += purchaseInactivityScore * 0.4;

  // Factor 2: Engagement Score (Weight 30%)
  const engagementRiskScore = Math.max(0, 100 - customer.engagementScore);
  if (customer.engagementScore < 30) {
    riskFactors.push({
      factor: 'Low Overall Engagement',
      weight: 0.3,
      score: engagementRiskScore,
      description: `Engagement index is critical (${customer.engagementScore}/100)`,
    });
  }
  totalScore += engagementRiskScore * 0.3;

  // Factor 3: Low Satisfaction Rating (Weight 20%)
  if (customer.satisfactionRating && customer.satisfactionRating <= 2) {
    riskFactors.push({
      factor: 'Negative Feedback / Low Rating',
      weight: 0.2,
      score: 90,
      description: `Customer submitted CSAT rating of ${customer.satisfactionRating}/5`,
    });
    totalScore += 90 * 0.2;
  } else if (customer.satisfactionRating && customer.satisfactionRating === 3) {
    totalScore += 40 * 0.2;
  }

  // Factor 4: Total Order Frequency (Weight 10%)
  if (customer.totalPurchases <= 1 && daysSincePurchase > 30) {
    riskFactors.push({
      factor: 'One-Time Buyer Stagnation',
      weight: 0.1,
      score: 80,
      description: 'Single purchase customer with no follow-up order',
    });
    totalScore += 80 * 0.1;
  }

  const finalRiskScore = Math.min(100, Math.round(totalScore));

  let churnRiskLevel: ChurnRiskLevel = 'low';
  if (finalRiskScore >= 75) {
    churnRiskLevel = 'critical';
  } else if (finalRiskScore >= 50) {
    churnRiskLevel = 'high';
  } else if (finalRiskScore >= 25) {
    churnRiskLevel = 'medium';
  }

  let suggestedAction = 'Maintain standard engagement';
  if (churnRiskLevel === 'critical') {
    suggestedAction = 'Send urgent win-back campaign offer with double loyalty points';
  } else if (churnRiskLevel === 'high') {
    suggestedAction = 'Schedule phone follow-up and offer 15% discount coupon';
  } else if (churnRiskLevel === 'medium') {
    suggestedAction = 'Send product recommendations based on previous order history';
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    email: customer.email,
    phone: customer.phone,
    daysSinceLastPurchase: daysSincePurchase,
    daysSinceLastActivity: daysSinceActivity,
    purchaseFrequencyMonths: Math.max(1, Math.round(daysSincePurchase / 30)),
    churnRiskLevel,
    churnRiskScore: finalRiskScore,
    riskFactors,
    suggestedAction,
  };
}
