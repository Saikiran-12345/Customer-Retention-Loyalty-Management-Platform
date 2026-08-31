/**
 * Bulk Promo Voucher Generator & Coupon Campaign Batch Service
 */

import { storageService } from './storageService';

export interface DiscountVoucherBatch {
  id: string;
  batchName: string;
  codePrefix: string;
  discountType: 'percentage' | 'fixed_amount' | 'free_shipping';
  discountValue: number;
  totalVouchersGenerated: number;
  totalVouchersRedeemed: number;
  minSubtotal: number;
  expiresAt: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_voucher_batches';

export const INITIAL_VOUCHER_BATCHES: DiscountVoucherBatch[] = [
  {
    id: 'batch-1',
    batchName: 'Spring 2026 VIP 20% Off Promotion',
    codePrefix: 'SPRING20',
    discountType: 'percentage',
    discountValue: 20,
    totalVouchersGenerated: 500,
    totalVouchersRedeemed: 184,
    minSubtotal: 50,
    expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'batch-2',
    batchName: 'Win-Back $15 Store Credit Voucher Batch',
    codePrefix: 'WINBACK15',
    discountType: 'fixed_amount',
    discountValue: 15,
    totalVouchersGenerated: 250,
    totalVouchersRedeemed: 92,
    minSubtotal: 30,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class DiscountVoucherGeneratorService {
  getAll(): DiscountVoucherBatch[] {
    return storageService.getItem<DiscountVoucherBatch[]>(STORAGE_KEY, INITIAL_VOUCHER_BATCHES);
  }

  generateBatch(batch: Omit<DiscountVoucherBatch, 'id' | 'totalVouchersRedeemed' | 'createdAt'>): DiscountVoucherBatch {
    const list = this.getAll();
    const newBatch: DiscountVoucherBatch = {
      ...batch,
      id: `batch-${Date.now()}`,
      totalVouchersRedeemed: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(newBatch);
    storageService.setItem(STORAGE_KEY, list);
    return newBatch;
  }
}

export const discountVoucherGeneratorService = new DiscountVoucherGeneratorService();
