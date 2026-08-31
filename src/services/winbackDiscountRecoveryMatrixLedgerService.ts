/**
 * Win-Back Coupon Discount Margin Yield & Recovery Ledger Service
 */

import { storageService } from './storageService';

export interface WinbackLedgerItem {
  id: string;
  offerCategory: string;
  redemptionRatePct: number;
  averageOrderValueUsd: number;
  netMarginRetainedUsd: number;
}

const STORAGE_KEY = 'crm_winback_ledger_items';

export const INITIAL_WINBACK_LEDGER_ITEMS: WinbackLedgerItem[] = [
  {
    id: 'wb-ldg-1',
    offerCategory: '500 Points Bonus Incentive',
    redemptionRatePct: 45.2,
    averageOrderValueUsd: 185.0,
    netMarginRetainedUsd: 11200.0,
  },
  {
    id: 'wb-ldg-2',
    offerCategory: '15% Off Storewide Coupon',
    redemptionRatePct: 28.4,
    averageOrderValueUsd: 145.0,
    netMarginRetainedUsd: 8400.0,
  },
];

export class WinbackDiscountRecoveryMatrixLedgerService {
  getAll(): WinbackLedgerItem[] {
    return storageService.getItem<WinbackLedgerItem[]>(STORAGE_KEY, INITIAL_WINBACK_LEDGER_ITEMS);
  }
}

export const winbackDiscountRecoveryMatrixLedgerService = new WinbackDiscountRecoveryMatrixLedgerService();
