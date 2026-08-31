/**
 * Loyalty Point Redemption Catalog Rules & Monetary Conversion Rates Service
 */

import { storageService } from './storageService';

export interface PointRedemptionRule {
  id: string;
  ruleTitle: string;
  pointsRequired: number; // e.g. 500 points
  monetaryDiscountValue: number; // e.g. $10 discount
  conversionRatePerPoint: number; // e.g. $0.02 / point
  minSubtotalRequirement: number;
  eligibleTierList: string[];
  isActive: boolean;
  totalRedemptionsProcessed: number;
}

const STORAGE_KEY = 'crm_point_redemption_rules';

export const INITIAL_REDEMPTION_RULES: PointRedemptionRule[] = [
  {
    id: 'prr-1',
    ruleTitle: '$10 Cash Discount for 500 Points',
    pointsRequired: 500,
    monetaryDiscountValue: 10,
    conversionRatePerPoint: 0.02,
    minSubtotalRequirement: 30,
    eligibleTierList: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
    isActive: true,
    totalRedemptionsProcessed: 320,
  },
  {
    id: 'prr-2',
    ruleTitle: '$25 Premium Cash Voucher for 1,000 Points',
    pointsRequired: 1000,
    monetaryDiscountValue: 25,
    conversionRatePerPoint: 0.025,
    minSubtotalRequirement: 60,
    eligibleTierList: ['Silver', 'Gold', 'Platinum', 'Diamond'],
    isActive: true,
    totalRedemptionsProcessed: 185,
  },
  {
    id: 'prr-3',
    ruleTitle: '$60 VIP Store Voucher for 2,000 Points',
    pointsRequired: 2000,
    monetaryDiscountValue: 60,
    conversionRatePerPoint: 0.03,
    minSubtotalRequirement: 120,
    eligibleTierList: ['Gold', 'Platinum', 'Diamond'],
    isActive: true,
    totalRedemptionsProcessed: 94,
  },
];

export class LoyaltyPointRedemptionRuleService {
  getAll(): PointRedemptionRule[] {
    return storageService.getItem<PointRedemptionRule[]>(STORAGE_KEY, INITIAL_REDEMPTION_RULES);
  }

  createRule(data: Omit<PointRedemptionRule, 'id' | 'totalRedemptionsProcessed'>): PointRedemptionRule {
    const list = this.getAll();
    const item: PointRedemptionRule = {
      ...data,
      id: `prr-${Date.now()}`,
      totalRedemptionsProcessed: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const loyaltyPointRedemptionRuleService = new LoyaltyPointRedemptionRuleService();
