/**
 * Customer Recency Decay Rate & Reactivation Probability Engine
 */

import { Customer, PurchaseRecord } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface RecencyDecayProfile {
  customerId: string;
  customerName: string;
  daysSinceLastOrder: number;
  decayRateScore: number; // 0.00 to 1.00
  reactivationProbabilityPct: number;
  decayCategory: 'Fresh Active' | 'Recent Buyer' | 'Declining Engagement' | 'High Risk Decay' | 'Dormant Account';
  recommendedReactivationAction: string;
}

/**
 * Calculates exponential recency decay rates and predicts customer reactivation probability
 */
export function calculateCustomerRecencyDecay(
  customer: Customer,
  purchases: PurchaseRecord[] = []
): RecencyDecayProfile {
  const daysSinceLastOrder = calculateDaysBetween(customer.lastPurchaseDate);

  // Exponential decay model: R = e^(-lambda * t)
  const lambda = 0.02; // Decay factor per day
  const decayRateScore = Math.round(Math.exp(-lambda * daysSinceLastOrder) * 100) / 100;
  const reactivationProbabilityPct = Math.min(95, Math.max(5, Math.round(decayRateScore * 100)));

  let decayCategory: RecencyDecayProfile['decayCategory'] = 'Fresh Active';
  let recommendedReactivationAction = 'Maintain standard automated updates.';

  if (daysSinceLastOrder <= 15) {
    decayCategory = 'Fresh Active';
    recommendedReactivationAction = 'Send post-purchase thank you note and review prompt.';
  } else if (daysSinceLastOrder <= 45) {
    decayCategory = 'Recent Buyer';
    recommendedReactivationAction = 'Send product category cross-sell recommendation email.';
  } else if (daysSinceLastOrder <= 90) {
    decayCategory = 'Declining Engagement';
    recommendedReactivationAction = 'Offer double loyalty points on next purchase within 14 days.';
  } else if (daysSinceLastOrder <= 180) {
    decayCategory = 'High Risk Decay';
    recommendedReactivationAction = 'Issue $15 Win-Back discount coupon code.';
  } else {
    decayCategory = 'Dormant Account';
    recommendedReactivationAction = 'Trigger automated re-engagement survey and phone call outreach.';
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    daysSinceLastOrder,
    decayRateScore,
    reactivationProbabilityPct,
    decayCategory,
    recommendedReactivationAction,
  };
}
