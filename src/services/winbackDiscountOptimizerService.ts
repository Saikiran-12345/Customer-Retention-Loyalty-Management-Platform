/**
 * Win-Back Offer Price Elasticity & Discount Optimization Service
 */

import { storageService } from './storageService';

export interface DiscountOptimizationRule {
  id: string;
  customerSegment: string;
  optimalDiscountPct: number; // e.g. 15%, 20%
  expectedRecoveryYieldPct: number;
  netMarginUpliftUsd: number;
  recommendedIncentiveType: 'percentage_discount' | 'bonus_loyalty_points' | 'free_gift';
}

const STORAGE_KEY = 'crm_winback_discount_optimizations';

export const INITIAL_DISCOUNT_OPTIMIZATIONS: DiscountOptimizationRule[] = [
  {
    id: 'disc-opt-1',
    customerSegment: 'Dormant VIP Gold Members (>90 days inactive)',
    optimalDiscountPct: 20,
    expectedRecoveryYieldPct: 48.5,
    netMarginUpliftUsd: 14500.0,
    recommendedIncentiveType: 'bonus_loyalty_points',
  },
  {
    id: 'disc-opt-2',
    customerSegment: 'Silver Tier Inactive Shoppers (60-90 days)',
    optimalDiscountPct: 15,
    expectedRecoveryYieldPct: 32.0,
    netMarginUpliftUsd: 8200.0,
    recommendedIncentiveType: 'percentage_discount',
  },
];

export class WinbackDiscountOptimizerService {
  getAll(): DiscountOptimizationRule[] {
    return storageService.getItem<DiscountOptimizationRule[]>(STORAGE_KEY, INITIAL_DISCOUNT_OPTIMIZATIONS);
  }
}

export const winbackDiscountOptimizerService = new WinbackDiscountOptimizerService();
