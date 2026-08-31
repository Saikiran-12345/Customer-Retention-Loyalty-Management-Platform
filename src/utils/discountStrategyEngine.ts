/**
 * Promotional Discount Optimization & Margin Protection Engine
 */

import { Customer, PurchaseRecord } from '../types';

export interface DiscountRecommendation {
  customerId: string;
  customerName: string;
  recommendedDiscountPct: number;
  maxOrderDiscountCap: number;
  recommendedIncentiveType: 'percentage_off' | 'bonus_points' | 'free_gift' | 'free_shipping';
  expectedConversionLiftPct: number;
  estimatedProfitMarginPct: number;
  reasoning: string;
}

/**
 * Calculates optimal discount strategy based on customer lifetime value and churn risk
 */
export function calculateDiscountRecommendations(
  customers: Customer[],
  purchases: PurchaseRecord[] = []
): DiscountRecommendation[] {
  return customers.map(customer => {
    let recommendedDiscountPct = 10;
    let maxOrderDiscountCap = 25;
    let recommendedIncentiveType: DiscountRecommendation['recommendedIncentiveType'] = 'percentage_off';
    let expectedConversionLiftPct = 15;
    let estimatedProfitMarginPct = 35;
    let reasoning = 'Standard promotional discount recommendation.';

    if (customer.churnRiskScore >= 70) {
      recommendedDiscountPct = 20;
      maxOrderDiscountCap = 50;
      recommendedIncentiveType = 'percentage_off';
      expectedConversionLiftPct = 35;
      estimatedProfitMarginPct = 20;
      reasoning = 'High churn risk requires aggressive win-back discount percentage.';
    } else if (customer.loyaltyTier === 'Platinum' || customer.loyaltyTier === 'Diamond') {
      recommendedDiscountPct = 15;
      maxOrderDiscountCap = 75;
      recommendedIncentiveType = 'bonus_points';
      expectedConversionLiftPct = 25;
      estimatedProfitMarginPct = 40;
      reasoning = 'VIP tier member responds best to double bonus points incentives.';
    } else if (customer.totalPurchases === 1) {
      recommendedDiscountPct = 10;
      maxOrderDiscountCap = 20;
      recommendedIncentiveType = 'free_shipping';
      expectedConversionLiftPct = 20;
      estimatedProfitMarginPct = 30;
      reasoning = 'Second purchase conversion optimized with free shipping incentive.';
    }

    return {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      recommendedDiscountPct,
      maxOrderDiscountCap,
      recommendedIncentiveType,
      expectedConversionLiftPct,
      estimatedProfitMarginPct,
      reasoning,
    };
  });
}
