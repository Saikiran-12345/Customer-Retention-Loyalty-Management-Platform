/**
 * Customer Multi-Factor Engagement Index Calculation Engine
 */

import { Customer, PurchaseRecord, CustomerFeedback } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface EngagementFactorMetrics {
  customerId: string;
  customerName: string;
  recencyFactorScore: number; // 0 - 100
  purchaseFrequencyFactorScore: number; // 0 - 100
  loyaltyParticipationFactorScore: number; // 0 - 100
  csatSatisfactionFactorScore: number; // 0 - 100
  compositeEngagementScore: number; // 0 - 100
  engagementTier: 'Champion Engaged' | 'Active Member' | 'Moderate Engagement' | 'Low Engagement' | 'Dormant';
}

/**
 * Computes sub-factor engagement scores and composite engagement index
 */
export function calculateCustomerEngagementFactors(
  customer: Customer,
  purchases: PurchaseRecord[] = [],
  feedbacks: CustomerFeedback[] = []
): EngagementFactorMetrics {
  const daysSinceOrder = calculateDaysBetween(customer.lastPurchaseDate);

  const recencyFactorScore = Math.max(0, Math.round(100 - daysSinceOrder * 0.75));
  const purchaseFrequencyFactorScore = Math.min(100, (customer.totalPurchases || 1) * 15);
  const loyaltyParticipationFactorScore = Math.min(100, Math.round(customer.loyaltyPoints / 35));

  let csatSatisfactionFactorScore = 70;
  if (customer.satisfactionRating) {
    csatSatisfactionFactorScore = customer.satisfactionRating * 20;
  }

  const compositeEngagementScore = Math.round(
    recencyFactorScore * 0.35 +
    purchaseFrequencyFactorScore * 0.30 +
    loyaltyParticipationFactorScore * 0.20 +
    csatSatisfactionFactorScore * 0.15
  );

  let engagementTier: EngagementFactorMetrics['engagementTier'] = 'Active Member';
  if (compositeEngagementScore >= 80) engagementTier = 'Champion Engaged';
  else if (compositeEngagementScore >= 60) engagementTier = 'Active Member';
  else if (compositeEngagementScore >= 40) engagementTier = 'Moderate Engagement';
  else if (compositeEngagementScore >= 20) engagementTier = 'Low Engagement';
  else engagementTier = 'Dormant';

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    recencyFactorScore,
    purchaseFrequencyFactorScore,
    loyaltyParticipationFactorScore,
    csatSatisfactionFactorScore,
    compositeEngagementScore,
    engagementTier,
  };
}
