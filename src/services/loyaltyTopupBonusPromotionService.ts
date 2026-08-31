/**
 * Loyalty Points Top-Up Cash Purchase Bonus Promotion Service
 */

import { storageService } from './storageService';

export interface TopupBonusPromotion {
  id: string;
  promotionTitle: string;
  minPointsPurchasePackage: number; // e.g. 1000 pts ($10)
  bonusPointsPct: number; // e.g. 20% bonus points
  totalPackagesPurchasedCount: number;
  grossRevenueUsd: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_topup_promotions';

export const INITIAL_TOPUP_PROMOTIONS: TopupBonusPromotion[] = [
  {
    id: 'top-prom-1',
    promotionTitle: 'Flash Sale: Buy 1,000 Points & Get 250 Extra Bonus Points FREE!',
    minPointsPurchasePackage: 1000,
    bonusPointsPct: 25,
    totalPackagesPurchasedCount: 340,
    grossRevenueUsd: 3400.0,
    isActive: true,
  },
  {
    id: 'top-prom-2',
    promotionTitle: 'VIP VIP Top-Up: 5,000 Points Pack (+30% Bonus Points)',
    minPointsPurchasePackage: 5000,
    bonusPointsPct: 30,
    totalPackagesPurchasedCount: 120,
    grossRevenueUsd: 6000.0,
    isActive: true,
  },
];

export class LoyaltyTopupBonusPromotionService {
  getAll(): TopupBonusPromotion[] {
    return storageService.getItem<TopupBonusPromotion[]>(STORAGE_KEY, INITIAL_TOPUP_PROMOTIONS);
  }
}

export const loyaltyTopupBonusPromotionService = new LoyaltyTopupBonusPromotionService();
