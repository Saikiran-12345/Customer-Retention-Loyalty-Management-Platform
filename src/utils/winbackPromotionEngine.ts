/**
 * Customer Win-Back Re-engagement Evaluator Engine
 */

import { Customer } from '../types';
import { WinbackCampaignRule } from '../services/winbackPromotionCampaignService';
import { calculateDaysBetween } from './retentionEngine';

export interface WinbackEligibilityStatus {
  customerId: string;
  customerName: string;
  daysInactive: number;
  matchedCampaignTitle: string;
  offerDiscountPct: number;
  bonusPointsIncentive: number;
  isEligible: boolean;
}

/**
 * Matches dormant customer accounts with win-back promotion campaign rules
 */
export function evaluateCustomerWinbackEligibility(
  customer: Customer,
  campaigns: WinbackCampaignRule[]
): WinbackEligibilityStatus {
  const daysInactive = calculateDaysBetween(customer.lastPurchaseDate);
  const matched = campaigns.find(c => daysInactive >= c.inactivityThresholdDays) || campaigns[0];

  const isEligible = daysInactive >= 45;

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    daysInactive,
    matchedCampaignTitle: matched ? matched.campaignTitle : 'Standard Win-Back',
    offerDiscountPct: matched ? matched.offerDiscountPct : 10,
    bonusPointsIncentive: matched ? matched.bonusPointsIncentive : 100,
    isEligible,
  };
}
