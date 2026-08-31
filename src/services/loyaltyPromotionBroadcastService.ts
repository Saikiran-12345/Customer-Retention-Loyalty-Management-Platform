/**
 * Loyalty Promotion Multi-Channel Broadcast Campaign Service
 */

import { storageService } from './storageService';

export interface PromotionBroadcastCampaign {
  id: string;
  broadcastTitle: string;
  targetTierAudience: 'All Tiers' | 'Silver+' | 'Gold+' | 'VIP Diamond';
  dispatchChannels: string[]; // e.g. ['email', 'sms', 'push']
  totalRecipientsCount: number;
  openRatePct: number;
  redemptionRatePct: number;
  dispatchedAt: string;
}

const STORAGE_KEY = 'crm_promotion_broadcasts';

export const INITIAL_PROMOTION_BROADCASTS: PromotionBroadcastCampaign[] = [
  {
    id: 'bcst-101',
    broadcastTitle: 'Weekend Double Points Flash Promotion Broadcast',
    targetTierAudience: 'All Tiers',
    dispatchChannels: ['email', 'push'],
    totalRecipientsCount: 1250,
    openRatePct: 48.5,
    redemptionRatePct: 18.2,
    dispatchedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'bcst-102',
    broadcastTitle: 'Exclusive VIP Gold & Platinum Private Sale Access',
    targetTierAudience: 'Gold+',
    dispatchChannels: ['email', 'sms'],
    totalRecipientsCount: 380,
    openRatePct: 74.1,
    redemptionRatePct: 32.5,
    dispatchedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPromotionBroadcastService {
  getAll(): PromotionBroadcastCampaign[] {
    return storageService.getItem<PromotionBroadcastCampaign[]>(STORAGE_KEY, INITIAL_PROMOTION_BROADCASTS);
  }

  createBroadcast(b: Omit<PromotionBroadcastCampaign, 'id' | 'totalRecipientsCount' | 'openRatePct' | 'redemptionRatePct' | 'dispatchedAt'>): PromotionBroadcastCampaign {
    const list = this.getAll();
    const item: PromotionBroadcastCampaign = {
      ...b,
      id: `bcst-${Date.now()}`,
      totalRecipientsCount: 0,
      openRatePct: 0,
      redemptionRatePct: 0,
      dispatchedAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const loyaltyPromotionBroadcastService = new LoyaltyPromotionBroadcastService();
