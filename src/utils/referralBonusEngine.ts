/**
 * Referral Bonus Points Calculation & Tier Incentive Multiplier Engine
 */

import { Customer } from '../types';

export interface ReferralRewardCalculation {
  referrerCustomerId: string;
  referrerName: string;
  basePoints: number;
  tierBonusPoints: number;
  totalPointsGranted: number;
  voucherDiscountPct: number;
  summaryText: string;
}

/**
 * Calculates referral reward bonus points based on referrer's loyalty tier
 */
export function calculateReferralReward(customer: Customer): ReferralRewardCalculation {
  const basePoints = 500;
  let tierBonusPoints = 0;
  let voucherDiscountPct = 10;

  switch (customer.loyaltyTier) {
    case 'Diamond':
      tierBonusPoints = 500; // Double points for Diamond
      voucherDiscountPct = 25;
      break;
    case 'Platinum':
      tierBonusPoints = 300;
      voucherDiscountPct = 20;
      break;
    case 'Gold':
      tierBonusPoints = 150;
      voucherDiscountPct = 15;
      break;
    case 'Silver':
      tierBonusPoints = 50;
      voucherDiscountPct = 10;
      break;
    default:
      tierBonusPoints = 0;
      voucherDiscountPct = 10;
      break;
  }

  const totalPointsGranted = basePoints + tierBonusPoints;
  const summaryText = `Awarded ${totalPointsGranted} total points (${basePoints} base + ${tierBonusPoints} ${customer.loyaltyTier} tier bonus) and ${voucherDiscountPct}% coupon voucher.`;

  return {
    referrerCustomerId: customer.id,
    referrerName: `${customer.firstName} ${customer.lastName}`,
    basePoints,
    tierBonusPoints,
    totalPointsGranted,
    voucherDiscountPct,
    summaryText,
  };
}
