/**
 * Win-Back Coupon Discount Recovery Yield Matrix Service
 */

import { storageService } from './storageService';

export interface WinbackMatrixItem {
  id: string;
  offerCategory: string; // e.g. "15% Off Coupon", "$25 Voucher", "500 Points Bonus"
  redemptionRatePct: number;
  averageOrderValueUsd: number;
  netMarginRetainedUsd: number;
  yieldRating: 'High Net Margin' | 'Moderate' | 'Low Yield';
}

const STORAGE_KEY = 'crm_winback_matrix_items';

export const INITIAL_WINBACK_MATRIX_ITEMS: WinbackMatrixItem[] = [
  {
    id: 'mat-wb-1',
    offerCategory: '500 Points Bonus Incentive',
    redemptionRatePct: 45.2,
    averageOrderValueUsd: 185.0,
    netMarginRetainedUsd: 11200.0,
    yieldRating: 'High Net Margin',
  },
  {
    id: 'mat-wb-2',
    offerCategory: '15% Off Storewide Coupon',
    redemptionRatePct: 28.4,
    averageOrderValueUsd: 145.0,
    netMarginRetainedUsd: 8400.0,
    yieldRating: 'High Net Margin',
  },
];

export class WinbackDiscountRecoveryMatrixService {
  getAll(): WinbackMatrixItem[] {
    return storageService.getItem<WinbackMatrixItem[]>(STORAGE_KEY, INITIAL_WINBACK_MATRIX_ITEMS);
  }
}

export const winbackDiscountRecoveryMatrixService = new WinbackDiscountRecoveryMatrixService();
