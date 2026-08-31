/**
 * Loyalty Tier Point Multiplier Rule Configuration Service
 */

import { storageService } from './storageService';

export interface TierMultiplierConfig {
  id: string;
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  baseMultiplierRate: number; // e.g. 1.0x, 1.25x, 1.5x, 2.0x
  weekendBonusMultiplier: number; // e.g. 0.5x
  birthdayBonusMultiplier: number; // e.g. 2.0x
  isActive: boolean;
}

const STORAGE_KEY = 'crm_tier_multiplier_configs';

export const INITIAL_TIER_CONFIGS: TierMultiplierConfig[] = [
  {
    id: 't-cfg-1',
    tierName: 'Bronze',
    baseMultiplierRate: 1.0,
    weekendBonusMultiplier: 0.25,
    birthdayBonusMultiplier: 1.5,
    isActive: true,
  },
  {
    id: 't-cfg-2',
    tierName: 'Gold',
    baseMultiplierRate: 1.5,
    weekendBonusMultiplier: 0.5,
    birthdayBonusMultiplier: 2.0,
    isActive: true,
  },
  {
    id: 't-cfg-3',
    tierName: 'Diamond',
    baseMultiplierRate: 2.0,
    weekendBonusMultiplier: 1.0,
    birthdayBonusMultiplier: 3.0,
    isActive: true,
  },
];

export class LoyaltyPointMultiplierRuleLedgerService {
  getAll(): TierMultiplierConfig[] {
    return storageService.getItem<TierMultiplierConfig[]>(STORAGE_KEY, INITIAL_TIER_CONFIGS);
  }
}

export const loyaltyPointMultiplierRuleLedgerService = new LoyaltyPointMultiplierRuleLedgerService();
