/**
 * Win-Back Coupon Discount Redemption & Margin Recovery Ledger Service
 */

import { storageService } from './storageService';

export interface WinbackRecoveryLedgerRecord {
  id: string;
  voucherCode: string;
  customerName: string;
  discountAmountUsd: number;
  orderTotalUsd: number;
  netMarginRetainedUsd: number;
  redeemedAt: string;
}

const STORAGE_KEY = 'crm_winback_recovery_ledger';

export const INITIAL_WINBACK_RECOVERY_RECORDS: WinbackRecoveryLedgerRecord[] = [
  {
    id: 'wb-rec-1',
    voucherCode: 'MISSYOU15-9912',
    customerName: 'Sarah Jenkins',
    discountAmountUsd: 22.5,
    orderTotalUsd: 150.0,
    netMarginRetainedUsd: 77.5,
    redeemedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'wb-rec-2',
    voucherCode: 'VIP25RECOVER-8812',
    customerName: 'Michael Chen',
    discountAmountUsd: 25.0,
    orderTotalUsd: 210.0,
    netMarginRetainedUsd: 115.0,
    redeemedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class WinbackDiscountRecoveryLedgerService {
  getAll(): WinbackRecoveryLedgerRecord[] {
    return storageService.getItem<WinbackRecoveryLedgerRecord[]>(STORAGE_KEY, INITIAL_WINBACK_RECOVERY_RECORDS);
  }
}

export const winbackDiscountRecoveryLedgerService = new WinbackDiscountRecoveryLedgerService();
