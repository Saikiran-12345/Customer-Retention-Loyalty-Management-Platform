/**
 * Coupon Expiration Urgency Classification Engine
 */

import { CouponExpiryAlertItem } from '../services/couponExpiryAlertService';

export interface CouponUrgencyEvaluation {
  alertId: string;
  voucherCode: string;
  urgencyLevel: 'Critical (Expires < 3 Days)' | 'Moderate (Expires < 7 Days)' | 'Low';
  recommendedSubjectLine: string;
}

/**
 * Evaluates voucher expiration urgency and generates personalized reminder headlines
 */
export function evaluateCouponUrgency(alerts: CouponExpiryAlertItem[]): CouponUrgencyEvaluation[] {
  return alerts.map(a => {
    let urgencyLevel: CouponUrgencyEvaluation['urgencyLevel'] = 'Low';
    let recommendedSubjectLine = 'Your discount coupon is expiring soon!';

    if (a.expirationDaysRemaining <= 3) {
      urgencyLevel = 'Critical (Expires < 3 Days)';
      recommendedSubjectLine = `🚨 Urgent: Your ${a.discountValueText} coupon expires in ${a.expirationDaysRemaining} days!`;
    } else if (a.expirationDaysRemaining <= 7) {
      urgencyLevel = 'Moderate (Expires < 7 Days)';
      recommendedSubjectLine = `Don't miss out! Redeem your ${a.discountValueText} voucher before it expires.`;
    }

    return {
      alertId: a.id,
      voucherCode: a.voucherCode,
      urgencyLevel,
      recommendedSubjectLine,
    };
  });
}
