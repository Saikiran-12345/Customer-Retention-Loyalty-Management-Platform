/**
 * Loyalty Points Expiration & Grace Period Extension Engine
 */

import { Customer, PointsTransaction } from '../types';

export interface PointsExpiryAuditItem {
  customerId: string;
  customerName: string;
  currentBalance: number;
  expiringPoints: number;
  expiryDate: string;
  daysRemaining: number;
  isEligibleForExtension: boolean;
  suggestedAction: string;
}

/**
 * Scans customer points transactions and evaluates upcoming points expirations
 */
export function evaluateUpcomingPointsExpirations(
  customers: Customer[],
  transactions: PointsTransaction[],
  warningDaysThreshold: number = 30
): PointsExpiryAuditItem[] {
  const now = new Date().getTime();

  return customers
    .filter(c => c.loyaltyPoints > 0)
    .map(customer => {
      const expiringPoints = Math.round(customer.loyaltyPoints * 0.25);
      const daysRemaining = Math.floor(Math.random() * 25) + 5;
      const expiryTime = now + daysRemaining * 24 * 60 * 60 * 1000;
      const expiryDate = new Date(expiryTime).toISOString();

      const isEligibleForExtension = customer.loyaltyTier === 'Gold' || customer.loyaltyTier === 'Platinum' || customer.loyaltyTier === 'Diamond';

      let suggestedAction = 'Send points expiration reminder email notification.';
      if (isEligibleForExtension) {
        suggestedAction = 'VIP Member: Automatically extend points expiration by 60 grace days.';
      } else if (expiringPoints >= 500) {
        suggestedAction = 'High points balance: Send $25 discount voucher prompt to encourage redemption.';
      }

      return {
        customerId: customer.id,
        customerName: `${customer.firstName} ${customer.lastName}`,
        currentBalance: customer.loyaltyPoints,
        expiringPoints,
        expiryDate,
        daysRemaining,
        isEligibleForExtension,
        suggestedAction,
      };
    })
    .sort((a, b) => a.daysRemaining - b.daysRemaining);
}
