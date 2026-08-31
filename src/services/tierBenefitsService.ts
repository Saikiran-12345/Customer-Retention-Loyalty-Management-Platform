/**
 * Loyalty Tier Benefits & Perquisites Configuration Service
 */

import { storageService } from './storageService';
import { LoyaltyTierName } from '../types';

export interface TierBenefitDefinition {
  id: string;
  tierName: LoyaltyTierName;
  perkTitle: string;
  perkDescription: string;
  category: 'shipping' | 'multiplier' | 'discount' | 'event' | 'support';
  isEnabled: boolean;
}

const STORAGE_KEY = 'crm_tier_benefits';

export const DEFAULT_TIER_BENEFITS: TierBenefitDefinition[] = [
  { id: 'b-1', tierName: 'Bronze', perkTitle: '1.0x Base Points', perkDescription: 'Earn 1 point for every $1 spent', category: 'multiplier', isEnabled: true },
  { id: 'b-2', tierName: 'Bronze', perkTitle: 'Birthday Discount Token', perkDescription: 'Receive 10% coupon on your birthday month', category: 'discount', isEnabled: true },
  { id: 's-1', tierName: 'Silver', perkTitle: '1.25x Points Multiplier', perkDescription: 'Earn 1.25 points for every $1 spent', category: 'multiplier', isEnabled: true },
  { id: 's-2', tierName: 'Silver', perkTitle: '5% Off Storewide', perkDescription: 'Automatic 5% discount applied at checkout', category: 'discount', isEnabled: true },
  { id: 's-3', tierName: 'Silver', perkTitle: 'Free Standard Shipping', perkDescription: 'Complimentary shipping on orders over $50', category: 'shipping', isEnabled: true },
  { id: 'g-1', tierName: 'Gold', perkTitle: '1.5x Points Multiplier', perkDescription: 'Earn 1.5 points for every $1 spent', category: 'multiplier', isEnabled: true },
  { id: 'g-2', tierName: 'Gold', perkTitle: '10% Off Storewide', perkDescription: 'Automatic 10% discount applied at checkout', category: 'discount', isEnabled: true },
  { id: 'g-3', tierName: 'Gold', perkTitle: 'Priority Customer Support', perkDescription: 'Dedicated fast-lane support response', category: 'support', isEnabled: true },
  { id: 'p-1', tierName: 'Platinum', perkTitle: '1.75x Points Multiplier', perkDescription: 'Earn 1.75 points for every $1 spent', category: 'multiplier', isEnabled: true },
  { id: 'p-2', tierName: 'Platinum', perkTitle: '15% Off Storewide', perkDescription: 'Automatic 15% discount applied at checkout', category: 'discount', isEnabled: true },
  { id: 'p-3', tierName: 'Platinum', perkTitle: 'Free Express Shipping', perkDescription: 'Complimentary 2-day express shipping on all orders', category: 'shipping', isEnabled: true },
  { id: 'd-1', tierName: 'Diamond', perkTitle: '2.0x Double Points', perkDescription: 'Earn double points on all orders', category: 'multiplier', isEnabled: true },
  { id: 'd-2', tierName: 'Diamond', perkTitle: '20% Off Storewide', perkDescription: 'Automatic 20% discount applied at checkout', category: 'discount', isEnabled: true },
  { id: 'd-3', tierName: 'Diamond', perkTitle: 'Exclusive VIP Event Access', perkDescription: 'Invitations to exclusive product launches', category: 'event', isEnabled: true },
];

export class TierBenefitsService {
  getAllBenefits(): TierBenefitDefinition[] {
    return storageService.getItem<TierBenefitDefinition[]>(STORAGE_KEY, DEFAULT_TIER_BENEFITS);
  }

  getBenefitsByTier(tierName: LoyaltyTierName): TierBenefitDefinition[] {
    return this.getAllBenefits().filter(b => b.tierName === tierName && b.isEnabled);
  }

  addBenefit(tierName: LoyaltyTierName, perkTitle: string, perkDescription: string, category: TierBenefitDefinition['category']): TierBenefitDefinition {
    const list = this.getAllBenefits();
    const newPerk: TierBenefitDefinition = {
      id: `perk-${Date.now()}`,
      tierName,
      perkTitle,
      perkDescription,
      category,
      isEnabled: true,
    };

    list.unshift(newPerk);
    storageService.setItem(STORAGE_KEY, list);
    return newPerk;
  }
}

export const tierBenefitsService = new TierBenefitsService();
