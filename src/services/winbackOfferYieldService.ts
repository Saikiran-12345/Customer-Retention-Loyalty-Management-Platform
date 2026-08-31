/**
 * Win-Back Offer Conversion Yield & Net Margin Service
 */

import { storageService } from './storageService';

export interface WinbackYieldMetric {
  id: string;
  offerType: string; // e.g. "15% Discount", "$20 Gift Voucher", "500 Bonus Points"
  targetedAccountsCount: number;
  redeemedAccountsCount: number;
  conversionYieldPct: number;
  incrementalNetProfitUsd: number;
}

const STORAGE_KEY = 'crm_winback_yields';

export const INITIAL_WINBACK_YIELDS: WinbackYieldMetric[] = [
  {
    id: 'yld-1',
    offerType: '15% Off Storewide Coupon',
    targetedAccountsCount: 450,
    redeemedAccountsCount: 128,
    conversionYieldPct: 28.44,
    incrementalNetProfitUsd: 8400.0,
  },
  {
    id: 'yld-2',
    offerType: '500 Bonus Loyalty Points',
    targetedAccountsCount: 320,
    redeemedAccountsCount: 145,
    conversionYieldPct: 45.31,
    incrementalNetProfitUsd: 11200.0,
  },
];

export class WinbackOfferYieldService {
  getAll(): WinbackYieldMetric[] {
    return storageService.getItem<WinbackYieldMetric[]>(STORAGE_KEY, INITIAL_WINBACK_YIELDS);
  }
}

export const winbackOfferYieldService = new WinbackOfferYieldService();
