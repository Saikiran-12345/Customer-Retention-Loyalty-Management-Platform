/**
 * Advanced Promotional Coupon & Discount Validation Service
 */

import { storageService } from './storageService';
import { Customer, PurchaseRecord } from '../types';

export interface CouponRule {
  id: string;
  code: string;
  name: string;
  discountType: 'fixed' | 'percentage';
  discountValue: number;
  minOrderValue: number;
  maxDiscountAmount?: number;
  usageLimit: number; // -1 for unlimited
  timesUsed: number;
  applicableTiers: string[]; // empty for all
  applicableSegments: string[]; // empty for all
  validFrom: string;
  validTo: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_promotional_coupons';

export const DEFAULT_COUPON_RULES: CouponRule[] = [
  {
    id: 'rule-1',
    code: 'WELCOME10',
    name: '10% New Customer Welcome Discount',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 50,
    maxDiscountAmount: 50,
    usageLimit: 1000,
    timesUsed: 142,
    applicableTiers: [],
    applicableSegments: ['new'],
    validFrom: '2024-01-01T00:00:00Z',
    validTo: '2030-12-31T23:59:59Z',
    isActive: true,
  },
  {
    id: 'rule-2',
    code: 'VIP50OFF',
    name: '$50 Off VIP Exclusive Reward',
    discountType: 'fixed',
    discountValue: 50,
    minOrderValue: 200,
    usageLimit: 200,
    timesUsed: 28,
    applicableTiers: ['Platinum', 'Diamond'],
    applicableSegments: ['vip', 'loyal'],
    validFrom: '2024-01-01T00:00:00Z',
    validTo: '2030-12-31T23:59:59Z',
    isActive: true,
  },
  {
    id: 'rule-3',
    code: 'WINBACK20',
    name: '20% Off At-Risk Re-engagement Offer',
    discountType: 'percentage',
    discountValue: 20,
    minOrderValue: 75,
    maxDiscountAmount: 100,
    usageLimit: 500,
    timesUsed: 64,
    applicableTiers: [],
    applicableSegments: ['at_risk', 'inactive'],
    validFrom: '2024-01-01T00:00:00Z',
    validTo: '2030-12-31T23:59:59Z',
    isActive: true,
  },
];

export class CouponEngineService {
  getAllRules(): CouponRule[] {
    return storageService.getItem<CouponRule[]>(STORAGE_KEY, DEFAULT_COUPON_RULES);
  }

  getRuleByCode(code: string): CouponRule | null {
    const rules = this.getAllRules();
    return rules.find(r => r.code.toUpperCase() === code.trim().toUpperCase()) || null;
  }

  evaluateCouponEligibility(
    code: string,
    orderSubtotal: number,
    customer?: Customer | null
  ): {
    eligible: boolean;
    discountAmount: number;
    finalSubtotal: number;
    rule?: CouponRule;
    reason?: string;
  } {
    const rule = this.getRuleByCode(code);

    if (!rule) {
      return { eligible: false, discountAmount: 0, finalSubtotal: orderSubtotal, reason: 'Invalid coupon code' };
    }

    if (!rule.isActive) {
      return { eligible: false, discountAmount: 0, finalSubtotal: orderSubtotal, reason: 'Coupon promotion is currently inactive' };
    }

    const now = new Date().getTime();
    if (new Date(rule.validFrom).getTime() > now || new Date(rule.validTo).getTime() < now) {
      return { eligible: false, discountAmount: 0, finalSubtotal: orderSubtotal, reason: 'Coupon promotion has expired or is not yet active' };
    }

    if (rule.usageLimit !== -1 && rule.timesUsed >= rule.usageLimit) {
      return { eligible: false, discountAmount: 0, finalSubtotal: orderSubtotal, reason: 'Coupon usage limit has been reached' };
    }

    if (orderSubtotal < rule.minOrderValue) {
      return {
        eligible: false,
        discountAmount: 0,
        finalSubtotal: orderSubtotal,
        reason: `Minimum order subtotal of $${rule.minOrderValue} is required to apply this coupon`,
      };
    }

    if (customer && rule.applicableTiers.length > 0 && !rule.applicableTiers.includes(customer.loyaltyTier)) {
      return {
        eligible: false,
        discountAmount: 0,
        finalSubtotal: orderSubtotal,
        reason: `Coupon is restricted to ${rule.applicableTiers.join(', ')} tier members`,
      };
    }

    let calculatedDiscount = 0;
    if (rule.discountType === 'fixed') {
      calculatedDiscount = rule.discountValue;
    } else {
      calculatedDiscount = (orderSubtotal * rule.discountValue) / 100;
      if (rule.maxDiscountAmount && calculatedDiscount > rule.maxDiscountAmount) {
        calculatedDiscount = rule.maxDiscountAmount;
      }
    }

    const discountAmount = Math.min(orderSubtotal, Math.round(calculatedDiscount * 100) / 100);
    const finalSubtotal = Math.max(0, orderSubtotal - discountAmount);

    return {
      eligible: true,
      discountAmount,
      finalSubtotal,
      rule,
    };
  }

  createRule(data: Omit<CouponRule, 'id' | 'timesUsed'>): CouponRule {
    const rules = this.getAllRules();
    const newRule: CouponRule = {
      ...data,
      id: `rule-${Date.now()}`,
      timesUsed: 0,
    };

    rules.unshift(newRule);
    storageService.setItem(STORAGE_KEY, rules);
    return newRule;
  }
}

export const couponEngineService = new CouponEngineService();
