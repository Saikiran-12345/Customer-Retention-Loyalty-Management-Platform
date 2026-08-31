/**
 * Temporary Loyalty Promotion Campaign Service
 */

import { storageService } from './storageService';

export interface LoyaltyPromotionCampaign {
  id: string;
  name: string;
  code: string;
  description: string;
  multiplier: number;
  bonusPointsFlat: number;
  targetTier: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_loyalty_promotions';

export const DEFAULT_PROMOTIONS: LoyaltyPromotionCampaign[] = [
  {
    id: 'promo-1',
    name: 'Weekend Double Points Extravaganza',
    code: 'WEEKEND2X',
    description: 'Earn 2.0x double points on all orders placed Saturday and Sunday.',
    multiplier: 2.0,
    bonusPointsFlat: 100,
    targetTier: 'all',
    startDate: '2024-01-01',
    endDate: '2030-12-31',
    isActive: true,
  },
  {
    id: 'promo-2',
    name: 'VIP Gold & Diamond Bonus Burst',
    code: 'VIPBURST',
    description: '250 flat bonus points on orders over $150 for Gold and Diamond tier members.',
    multiplier: 1.5,
    bonusPointsFlat: 250,
    targetTier: 'Gold',
    startDate: '2024-01-01',
    endDate: '2030-12-31',
    isActive: true,
  },
];

export class LoyaltyPromotionService {
  getAll(): LoyaltyPromotionCampaign[] {
    return storageService.getItem<LoyaltyPromotionCampaign[]>(STORAGE_KEY, DEFAULT_PROMOTIONS);
  }

  createPromotion(promo: Omit<LoyaltyPromotionCampaign, 'id'>): LoyaltyPromotionCampaign {
    const list = this.getAll();
    const newPromo: LoyaltyPromotionCampaign = {
      ...promo,
      id: `promo-${Date.now()}`,
    };

    list.unshift(newPromo);
    storageService.setItem(STORAGE_KEY, list);
    return newPromo;
  }
}

export const loyaltyPromotionService = new LoyaltyPromotionService();
