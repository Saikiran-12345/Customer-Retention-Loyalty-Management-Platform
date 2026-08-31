/**
 * Win-Back Offer Net Margin Yield Optimizer Matrix Service
 */

import { storageService } from './storageService';

export interface WinbackYieldMatrixRecord {
  id: string;
  offerIncentiveTitle: string; // e.g. "15% Coupon", "500 Points", "$25 Gift Card"
  targetDormantWindowDays: number;
  conversionYieldPct: number;
  netMarginRetainedUsd: number;
  yieldRating: 'Optimal High Margin' | 'Moderate' | 'Low Yield';
}

const STORAGE_KEY = 'crm_winback_yield_matrix_records';

export const INITIAL_WINBACK_YIELD_RECORDS: WinbackYieldMatrixRecord[] = [
  {
    id: 'wb-yld-rec-1',
    offerIncentiveTitle: '500 Points Bonus Incentive',
    targetDormantWindowDays: 45,
    conversionYieldPct: 45.2,
    netMarginRetainedUsd: 11200.0,
    yieldRating: 'Optimal High Margin',
  },
  {
    id: 'wb-yld-rec-2',
    offerIncentiveTitle: '15% Off Storewide Coupon',
    targetDormantWindowDays: 60,
    conversionYieldPct: 28.4,
    netMarginRetainedUsd: 8400.0,
    yieldRating: 'Optimal High Margin',
  },
];

export class WinbackOfferYieldOptimizerMatrixService {
  getAll(): WinbackYieldMatrixRecord[] {
    return storageService.getItem<WinbackYieldMatrixRecord[]>(STORAGE_KEY, INITIAL_WINBACK_YIELD_RECORDS);
  }
}

export const winbackOfferYieldOptimizerMatrixService = new WinbackOfferYieldOptimizerMatrixService();
