/**
 * Dynamic Cart Discount Calculation Engine
 */

import { DynamicDiscountRule } from '../services/dynamicPriceDiscountService';

export interface CartDiscountEvaluation {
  cartSubtotalUsd: number;
  appliedDiscountPercentage: number;
  discountSavingsAmountUsd: number;
  finalCartTotalUsd: number;
  isBonusGiftQualified: boolean;
}

/**
 * Evaluates active dynamic cart discount rules against cart order subtotal
 */
export function calculateDynamicCartDiscount(
  cartSubtotalUsd: number,
  rules: DynamicDiscountRule[]
): CartDiscountEvaluation {
  const sorted = [...rules].sort((a, b) => b.minCartSubtotalUsd - a.minCartSubtotalUsd);
  const matched = sorted.find(r => cartSubtotalUsd >= r.minCartSubtotalUsd) || sorted[sorted.length - 1];

  const appliedDiscountPercentage = matched ? matched.discountPercentage : 0;
  const discountSavingsAmountUsd = Math.round((cartSubtotalUsd * (appliedDiscountPercentage / 100)) * 100) / 100;
  const finalCartTotalUsd = cartSubtotalUsd - discountSavingsAmountUsd;
  const isBonusGiftQualified = matched ? matched.bonusGiftThreshold : false;

  return {
    cartSubtotalUsd,
    appliedDiscountPercentage,
    discountSavingsAmountUsd,
    finalCartTotalUsd,
    isBonusGiftQualified,
  };
}
