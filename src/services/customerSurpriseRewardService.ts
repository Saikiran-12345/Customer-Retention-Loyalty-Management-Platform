/**
 * Customer Surprise & Delight Milestone Gift Service
 */

import { storageService } from './storageService';

export interface SurpriseGiftCampaign {
  id: string;
  giftTitle: string;
  triggerEvent: 'anniversary' | 'birthday' | 'milestone_order' | 'random_act_of_kindness';
  rewardType: 'bonus_points' | 'free_product' | 'gift_card';
  rewardAmount: number;
  totalGiftsAwarded: number;
  isActive: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_surprise_gifts';

export const INITIAL_SURPRISE_GIFTS: SurpriseGiftCampaign[] = [
  {
    id: 'gift-1',
    giftTitle: '1-Year Loyalty Anniversary 500 Bonus Points Gift',
    triggerEvent: 'anniversary',
    rewardType: 'bonus_points',
    rewardAmount: 500,
    totalGiftsAwarded: 140,
    isActive: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'gift-2',
    giftTitle: 'Birthday Month $15 Free Gift Card Voucher',
    triggerEvent: 'birthday',
    rewardType: 'gift_card',
    rewardAmount: 15,
    totalGiftsAwarded: 215,
    isActive: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerSurpriseRewardService {
  getAll(): SurpriseGiftCampaign[] {
    return storageService.getItem<SurpriseGiftCampaign[]>(STORAGE_KEY, INITIAL_SURPRISE_GIFTS);
  }

  createSurpriseGift(gift: Omit<SurpriseGiftCampaign, 'id' | 'totalGiftsAwarded' | 'createdAt'>): SurpriseGiftCampaign {
    const list = this.getAll();
    const item: SurpriseGiftCampaign = {
      ...gift,
      id: `gift-${Date.now()}`,
      totalGiftsAwarded: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerSurpriseRewardService = new CustomerSurpriseRewardService();
