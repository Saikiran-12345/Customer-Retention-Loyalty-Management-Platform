/**
 * Tier Downgrade Grace Period Extension Evaluator Engine
 */

import { Customer } from '../types';
import { TierExpiryPolicy } from '../services/loyaltyTierExpiryPolicyService';
import { calculateDaysBetween } from './retentionEngine';

export interface GracePeriodAuditStatus {
  customerId: string;
  customerName: string;
  currentTier: string;
  daysInactive: number;
  gracePeriodDaysAllowed: number;
  isInGracePeriod: boolean;
  daysRemainingInGracePeriod: number;
  recommendedAction: string;
}

/**
 * Evaluates whether customer accounts are within tier downgrade grace periods
 */
export function evaluateCustomerGracePeriod(
  customer: Customer,
  policies: TierExpiryPolicy[]
): GracePeriodAuditStatus {
  const daysInactive = calculateDaysBetween(customer.lastPurchaseDate);
  const policy = policies.find(p => p.tierName === customer.loyaltyTier) || policies[0];

  const gracePeriodDaysAllowed = policy ? policy.gracePeriodDays : 30;
  const isInGracePeriod = daysInactive > 365 && daysInactive <= (365 + gracePeriodDaysAllowed);
  const daysRemainingInGracePeriod = Math.max(0, (365 + gracePeriodDaysAllowed) - daysInactive);

  let recommendedAction = 'Account status active and compliant.';
  if (isInGracePeriod) {
    recommendedAction = `Trigger grace period alert email! ${daysRemainingInGracePeriod} days left before ${customer.loyaltyTier} tier downgrade.`;
  } else if (daysInactive > (365 + gracePeriodDaysAllowed)) {
    recommendedAction = `Execute soft tier downgrade to ${customer.loyaltyTier === 'Diamond' ? 'Platinum' : 'Bronze'}.`;
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    currentTier: customer.loyaltyTier,
    daysInactive,
    gracePeriodDaysAllowed,
    isInGracePeriod,
    daysRemainingInGracePeriod,
    recommendedAction,
  };
}
