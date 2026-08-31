/**
 * Dynamic Loyalty Tier Perk Benefits Service
 */

import { storageService } from './storageService';

export interface TierPerkRule {
  id: string;
  perkTitle: string;
  description: string;
  requiredTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  perkType: 'free_shipping' | 'double_points' | 'priority_support' | 'exclusive_event' | 'birthday_gift';
  isActive: boolean;
}

const STORAGE_KEY = 'crm_tier_perks';

export const INITIAL_TIER_PERKS: TierPerkRule[] = [
  {
    id: 'perk-1',
    perkTitle: 'Free Standard Ground Shipping',
    description: 'Free shipping on all orders with no minimum purchase requirement.',
    requiredTier: 'Silver',
    perkType: 'free_shipping',
    isActive: true,
  },
  {
    id: 'perk-2',
    perkTitle: '2.0x Double Points Multiplier',
    description: 'Earn 2 points for every $1 spent on all eligible merchandise purchases.',
    requiredTier: 'Platinum',
    perkType: 'double_points',
    isActive: true,
  },
  {
    id: 'perk-3',
    perkTitle: 'VIP Dedicated Concierge Support',
    description: '24/7 priority support line with response times under 15 minutes.',
    requiredTier: 'Diamond',
    perkType: 'priority_support',
    isActive: true,
  },
];

export class LoyaltyTierBenefitRulesService {
  getAll(): TierPerkRule[] {
    return storageService.getItem<TierPerkRule[]>(STORAGE_KEY, INITIAL_TIER_PERKS);
  }

  createPerk(perk: Omit<TierPerkRule, 'id'>): TierPerkRule {
    const list = this.getAll();
    const newPerk: TierPerkRule = {
      ...perk,
      id: `perk-${Date.now()}`,
    };

    list.unshift(newPerk);
    storageService.setItem(STORAGE_KEY, list);
    return newPerk;
  }
}

export const loyaltyTierBenefitRulesService = new LoyaltyTierBenefitRulesService();
