import { describe, it, expect, beforeEach } from 'vitest';
import { couponEngineService } from '../services/couponEngineService';
import { Customer } from '../types';

describe('Coupon Engine Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('validates WELCOME10 coupon rule for new order subtotal', () => {
    const res = couponEngineService.evaluateCouponEligibility('WELCOME10', 100);
    expect(res.eligible).toBe(true);
    expect(res.discountAmount).toBe(10); // 10% of 100
    expect(res.finalSubtotal).toBe(90);
  });

  it('rejects coupon when minimum order subtotal is not reached', () => {
    const res = couponEngineService.evaluateCouponEligibility('VIP50OFF', 100); // min $200
    expect(res.eligible).toBe(false);
    expect(res.reason).toContain('Minimum order subtotal');
  });

  it('creates new promotional coupon rules', () => {
    const rule = couponEngineService.createRule({
      code: 'SPRING25',
      name: 'Spring 25% Off Promo',
      discountType: 'percentage',
      discountValue: 25,
      minOrderValue: 50,
      usageLimit: 100,
      applicableTiers: [],
      applicableSegments: [],
      validFrom: '2024-01-01T00:00:00Z',
      validTo: '2024-12-31T23:59:59Z',
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(couponEngineService.getRuleByCode('SPRING25')).not.toBeNull();
  });
});
