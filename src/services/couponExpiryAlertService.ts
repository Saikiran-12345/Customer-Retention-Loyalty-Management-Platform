/**
 * Coupon Voucher Expiration Warning Alert Service
 */

import { storageService } from './storageService';

export interface CouponExpiryAlertItem {
  id: string;
  voucherCode: string;
  customerName: string;
  discountValueText: string; // e.g. "20% OFF", "$15 Voucher"
  expirationDaysRemaining: number; // e.g. 3 days
  reminderEmailStatus: 'sent' | 'pending' | 'claimed';
  createdAt: string;
}

const STORAGE_KEY = 'crm_coupon_expiry_alerts';

export const INITIAL_EXPIRY_ALERTS: CouponExpiryAlertItem[] = [
  {
    id: 'exp-al-1',
    voucherCode: 'WELCOME20-9912',
    customerName: 'Sarah Jenkins',
    discountValueText: '20% OFF Storewide',
    expirationDaysRemaining: 2,
    reminderEmailStatus: 'sent',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'exp-al-2',
    voucherCode: 'VIPGIFT15-8812',
    customerName: 'Michael Chen',
    discountValueText: '$15 Free Store Credit',
    expirationDaysRemaining: 4,
    reminderEmailStatus: 'pending',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CouponExpiryAlertService {
  getAll(): CouponExpiryAlertItem[] {
    return storageService.getItem<CouponExpiryAlertItem[]>(STORAGE_KEY, INITIAL_EXPIRY_ALERTS);
  }

  sendReminder(id: string): CouponExpiryAlertItem | null {
    const list = this.getAll();
    const item = list.find(e => e.id === id);
    if (!item) return null;

    item.reminderEmailStatus = 'sent';
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const couponExpiryAlertService = new CouponExpiryAlertService();
