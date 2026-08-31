/**
 * Product Bundle Savings & Profit Margin Calculator Engine
 */

import { ProductBundleRule } from '../services/productCategoryBundlingService';

export interface BundleCalculationResult {
  bundleTitle: string;
  combinedPriceUsd: number;
  discountedBundlePriceUsd: number;
  customerSavingsUsd: number;
  bonusPointsAwarded: number;
}

/**
 * Calculates customer savings and bonus points earned for promotional bundles
 */
export function calculateBundleSavings(
  primaryPrice: number,
  bundledPrice: number,
  rule: ProductBundleRule
): BundleCalculationResult {
  const combinedPriceUsd = primaryPrice + bundledPrice;
  const savings = Math.round((combinedPriceUsd * (rule.bundleDiscountPct / 100)) * 100) / 100;
  const discountedBundlePriceUsd = combinedPriceUsd - savings;

  return {
    bundleTitle: rule.bundleTitle,
    combinedPriceUsd,
    discountedBundlePriceUsd,
    customerSavingsUsd: savings,
    bonusPointsAwarded: rule.bonusPointsAwarded,
  };
}
