/**
 * Win-Back Promotion Campaign & Automated Re-engagement Service
 */

import { storageService } from './storageService';

export interface WinbackCampaignRule {
  id: string;
  campaignTitle: string;
  inactivityThresholdDays: number; // e.g. 60, 90, 120 days
  offerDiscountPct: number; // e.g. 15%, 20%
  bonusPointsIncentive: number; // e.g. 250 pts
  expiryDays: number; // e.g. 14 days
  totalTargetedAccounts: number;
  totalReengagedAccounts: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_winback_campaigns';

export const INITIAL_WINBACK_CAMPAIGNS: WinbackCampaignRule[] = [
  {
    id: 'wb-1',
    campaignTitle: '60-Day Inactive Members 15% Off Win-Back',
    inactivityThresholdDays: 60,
    offerDiscountPct: 15,
    bonusPointsIncentive: 250,
    expiryDays: 14,
    totalTargetedAccounts: 180,
    totalReengagedAccounts: 54,
    isActive: true,
  },
  {
    id: 'wb-2',
    campaignTitle: '90-Day VIP Accounts $25 Cash Credit Re-engagement',
    inactivityThresholdDays: 90,
    offerDiscountPct: 25,
    bonusPointsIncentive: 500,
    expiryDays: 14,
    totalTargetedAccounts: 95,
    totalReengagedAccounts: 38,
    isActive: true,
  },
];

export class WinbackPromotionCampaignService {
  getAll(): WinbackCampaignRule[] {
    return storageService.getItem<WinbackCampaignRule[]>(STORAGE_KEY, INITIAL_WINBACK_CAMPAIGNS);
  }

  createCampaign(data: Omit<WinbackCampaignRule, 'id' | 'totalTargetedAccounts' | 'totalReengagedAccounts'>): WinbackCampaignRule {
    const list = this.getAll();
    const item: WinbackCampaignRule = {
      ...data,
      id: `wb-${Date.now()}`,
      totalTargetedAccounts: 0,
      totalReengagedAccounts: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const winbackPromotionCampaignService = new WinbackPromotionCampaignService();
