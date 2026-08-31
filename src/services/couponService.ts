/**
 * Coupon & Promotional Code Management Service
 */

import { storageService } from './storageService';
import { RewardRedemption } from '../types';

export interface CouponVoucher {
  id: string;
  code: string;
  discountType: 'fixed' | 'percentage';
  discountValue: number;
  minOrderValue: number;
  customerId?: string;
  isUsed: boolean;
  usedAt?: string | null;
  expiresAt: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_coupons';

export class CouponService {
  getAll(): CouponVoucher[] {
    return storageService.getItem<CouponVoucher[]>(STORAGE_KEY, [
      {
        id: 'coup-1',
        code: 'SAVE25-SR892',
        discountType: 'fixed',
        discountValue: 25,
        minOrderValue: 100,
        customerId: 'cust-102',
        isUsed: true,
        usedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'coup-2',
        code: 'WINBACK15-DK',
        discountType: 'percentage',
        discountValue: 15,
        minOrderValue: 50,
        customerId: 'cust-103',
        isUsed: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]);
  }

  getValidCoupon(code: string, customerId?: string): { isValid: boolean; coupon?: CouponVoucher; error?: string } {
    const coupons = this.getAll();
    const coupon = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());

    if (!coupon) {
      return { isValid: false, error: 'Coupon code not found' };
    }

    if (coupon.isUsed) {
      return { isValid: false, error: 'Coupon code has already been redeemed' };
    }

    if (new Date(coupon.expiresAt).getTime() < new Date().getTime()) {
      return { isValid: false, error: 'Coupon code has expired' };
    }

    if (coupon.customerId && customerId && coupon.customerId !== customerId) {
      return { isValid: false, error: 'Coupon is assigned to another customer account' };
    }

    return { isValid: true, coupon };
  }

  generateCoupon(
    discountType: 'fixed' | 'percentage',
    discountValue: number,
    minOrderValue: number = 0,
    customerId?: string,
    validDays: number = 30
  ): CouponVoucher {
    const coupons = this.getAll();
    const prefix = discountType === 'fixed' ? 'FIXED' : 'PCT';
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    const code = `${prefix}${discountValue}-${rand}`;

    const now = new Date();
    const expiresAt = new Date(now.getTime() + validDays * 24 * 60 * 60 * 1000).toISOString();

    const coupon: CouponVoucher = {
      id: `coup-${Date.now()}`,
      code,
      discountType,
      discountValue,
      minOrderValue,
      customerId,
      isUsed: false,
      expiresAt,
      createdAt: now.toISOString(),
    };

    coupons.unshift(coupon);
    storageService.setItem(STORAGE_KEY, coupons);
    return coupon;
  }
}

export const couponService = new CouponService();
