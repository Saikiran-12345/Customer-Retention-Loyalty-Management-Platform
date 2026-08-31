/**
 * Customer Gift Card Balance Audit & Expiration Extension Service
 */

import { storageService } from './storageService';

export interface GiftCardExtensionRecord {
  id: string;
  giftCardCode: string;
  customerName: string;
  remainingBalanceUsd: number;
  originalExpiryDate: string;
  extendedExpiryDate: string;
  extensionReason: 'vip_perk' | 'customer_support_courtesy' | 'promo_extension';
  approvedBy: string;
}

const STORAGE_KEY = 'crm_giftcard_extensions';

export const INITIAL_GIFTCARD_EXTENSIONS: GiftCardExtensionRecord[] = [
  {
    id: 'gc-ext-1',
    giftCardCode: 'GC-9912-8812',
    customerName: 'Sarah Jenkins',
    remainingBalanceUsd: 45.0,
    originalExpiryDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    extendedExpiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    extensionReason: 'vip_perk',
    approvedBy: 'Support Agent (Alex)',
  },
  {
    id: 'gc-ext-2',
    giftCardCode: 'GC-7712-4412',
    customerName: 'Michael Chen',
    remainingBalanceUsd: 25.0,
    originalExpiryDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    extendedExpiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    extensionReason: 'customer_support_courtesy',
    approvedBy: 'Support Manager (Jordan)',
  },
];

export class GiftCardExtensionLedgerService {
  getAll(): GiftCardExtensionRecord[] {
    return storageService.getItem<GiftCardExtensionRecord[]>(STORAGE_KEY, INITIAL_GIFTCARD_EXTENSIONS);
  }
}

export const giftCardExtensionLedgerService = new GiftCardExtensionLedgerService();
