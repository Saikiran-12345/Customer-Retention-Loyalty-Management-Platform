/**
 * Advanced Loyalty Tier Qualification Thresholds & Rule Engine Service
 */

import { storageService } from './storageService';

export interface AdvancedTierRule {
  id: string;
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  minSpendThreshold: number;
  minOrdersThreshold: number;
  minPointsThreshold: number;
  perkBenefitsList: string[];
  pointMultiplier: number;
  discountPercentage: number;
  customBadgeColor: string;
  isActive: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'crm_advanced_tier_rules';

export const INITIAL_ADVANCED_TIER_RULES: AdvancedTierRule[] = [
  {
    id: 'atr-1',
    tierName: 'Bronze',
    minSpendThreshold: 0,
    minOrdersThreshold: 0,
    minPointsThreshold: 0,
    perkBenefitsList: ['Standard Earn Rate (1 pt / $1)', 'Access to Rewards Catalog'],
    pointMultiplier: 1.0,
    discountPercentage: 0,
    customBadgeColor: 'slate',
    isActive: true,
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'atr-2',
    tierName: 'Silver',
    minSpendThreshold: 500,
    minOrdersThreshold: 3,
    minPointsThreshold: 500,
    perkBenefitsList: ['1.25x Point Multiplier', 'Free Standard Shipping', 'Birthday Bonus Points'],
    pointMultiplier: 1.25,
    discountPercentage: 5,
    customBadgeColor: 'zinc',
    isActive: true,
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'atr-3',
    tierName: 'Gold',
    minSpendThreshold: 1500,
    minOrdersThreshold: 6,
    minPointsThreshold: 1500,
    perkBenefitsList: ['1.5x Point Multiplier', 'Free Priority Shipping', '10% Flat Store Discount'],
    pointMultiplier: 1.5,
    discountPercentage: 10,
    customBadgeColor: 'amber',
    isActive: true,
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'atr-4',
    tierName: 'Platinum',
    minSpendThreshold: 3000,
    minOrdersThreshold: 10,
    minPointsThreshold: 3000,
    perkBenefitsList: ['2.0x Double Points Multiplier', '15% Flat Store Discount', 'Dedicated Account Manager'],
    pointMultiplier: 2.0,
    discountPercentage: 15,
    customBadgeColor: 'indigo',
    isActive: true,
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'atr-5',
    tierName: 'Diamond',
    minSpendThreshold: 5000,
    minOrdersThreshold: 15,
    minPointsThreshold: 5000,
    perkBenefitsList: ['2.5x Max Points Multiplier', '20% Flat Store Discount', 'VIP Diamond Lounge & Exclusive Events'],
    pointMultiplier: 2.5,
    discountPercentage: 20,
    customBadgeColor: 'sky',
    isActive: true,
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyTierRuleService {
  getAll(): AdvancedTierRule[] {
    return storageService.getItem<AdvancedTierRule[]>(STORAGE_KEY, INITIAL_ADVANCED_TIER_RULES);
  }

  updateRule(id: string, updates: Partial<AdvancedTierRule>): AdvancedTierRule | null {
    const list = this.getAll();
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return null;

    list[idx] = {
      ...list[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    storageService.setItem(STORAGE_KEY, list);
    return list[idx];
  }
}

export const loyaltyTierRuleService = new LoyaltyTierRuleService();
