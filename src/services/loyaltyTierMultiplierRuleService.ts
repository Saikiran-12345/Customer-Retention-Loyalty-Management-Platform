/**
 * Dynamic Loyalty Tier Point Earning Multiplier Rules Service
 */

import { storageService } from './storageService';

export interface TierMultiplierRule {
  id: string;
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  basePointsPerDollar: number; // e.g. 1
  tierMultiplier: number; // e.g. 1.0, 1.25, 1.5, 2.0, 2.5
  effectiveMultiplier: number; // base * tierMultiplier
  isActive: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'crm_tier_multipliers';

export const INITIAL_TIER_MULTIPLIERS: TierMultiplierRule[] = [
  {
    id: 'mult-1',
    tierName: 'Bronze',
    basePointsPerDollar: 1,
    tierMultiplier: 1.0,
    effectiveMultiplier: 1.0,
    isActive: true,
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mult-2',
    tierName: 'Silver',
    basePointsPerDollar: 1,
    tierMultiplier: 1.25,
    effectiveMultiplier: 1.25,
    isActive: true,
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mult-3',
    tierName: 'Gold',
    basePointsPerDollar: 1,
    tierMultiplier: 1.5,
    effectiveMultiplier: 1.5,
    isActive: true,
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mult-4',
    tierName: 'Platinum',
    basePointsPerDollar: 1,
    tierMultiplier: 2.0,
    effectiveMultiplier: 2.0,
    isActive: true,
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mult-5',
    tierName: 'Diamond',
    basePointsPerDollar: 1,
    tierMultiplier: 2.5,
    effectiveMultiplier: 2.5,
    isActive: true,
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyTierMultiplierRuleService {
  getAll(): TierMultiplierRule[] {
    return storageService.getItem<TierMultiplierRule[]>(STORAGE_KEY, INITIAL_TIER_MULTIPLIERS);
  }

  updateMultiplier(tierName: string, newMultiplier: number): TierMultiplierRule | null {
    const list = this.getAll();
    const rule = list.find(r => r.tierName === tierName);
    if (!rule) return null;

    rule.tierMultiplier = newMultiplier;
    rule.effectiveMultiplier = rule.basePointsPerDollar * newMultiplier;
    rule.updatedAt = new Date().toISOString();

    storageService.setItem(STORAGE_KEY, list);
    return rule;
  }
}

export const loyaltyTierMultiplierRuleService = new LoyaltyTierMultiplierRuleService();
