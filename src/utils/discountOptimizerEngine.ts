/**
 * Optimal Discount Percentage & Margin Protection Calculator Engine
 */

import { Customer } from '../types';

export interface DiscountRecommendationResult {
  customerId: string;
  customerName: string;
  recommendedDiscountPct: number; // e.g. 10%, 15%, 20%
  recommendedIncentiveType: 'Percentage Off' | 'Flat Cash Off' | 'Double Points Bonus' | 'Free Gift Item';
  projectedConversionProbabilityPct: number;
  expectedMarginAfterDiscountPct: number;
}

/**
 * Calculates optimal discount percentage to maximize profit while securing purchase conversion
 */
export function calculateOptimalDiscountRecommendation(
  customer: Customer,
  baselineGrossMarginPct: number = 0.50
): DiscountRecommendationResult {
  let recommendedDiscountPct = 10;
  let recommendedIncentiveType: DiscountRecommendationResult['recommendedIncentiveType'] = 'Percentage Off';

  if (customer.churnRiskScore >= 75) {
    recommendedDiscountPct = 20;
    recommendedIncentiveType = 'Flat Cash Off';
  } else if (customer.churnRiskScore >= 50) {
    recommendedDiscountPct = 15;
    recommendedIncentiveType = 'Percentage Off';
  } else if (customer.segment === 'vip') {
    recommendedDiscountPct = 10;
    recommendedIncentiveType = 'Double Points Bonus';
  }

  const projectedConversionProbabilityPct = Math.min(95, Math.round(50 + recommendedDiscountPct * 2.2));
  const expectedMarginAfterDiscountPct = Math.round((baselineGrossMarginPct - recommendedDiscountPct / 100) * 100 * 10) / 10;

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    recommendedDiscountPct,
    recommendedIncentiveType,
    projectedConversionProbabilityPct,
    expectedMarginAfterDiscountPct,
  };
}
