/**
 * Customer Referral Code & Shareable Link Generator Service
 */

import { storageService } from './storageService';

export interface ReferralLinkItem {
  id: string;
  customerCode: string;
  customerName: string;
  referralCode: string;
  shareableUrl: string;
  totalClicksCount: number;
  totalConversionsCount: number;
  totalPointsEarned: number;
  createdAt: string;
}

const STORAGE_KEY = 'crm_referral_links';

export const INITIAL_REFERRAL_LINKS: ReferralLinkItem[] = [
  {
    id: 'link-101',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    referralCode: 'SARAH2026',
    shareableUrl: 'https://store.brand.com/ref/SARAH2026',
    totalClicksCount: 145,
    totalConversionsCount: 12,
    totalPointsEarned: 3000,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'link-102',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    referralCode: 'MIKE2026',
    shareableUrl: 'https://store.brand.com/ref/MIKE2026',
    totalClicksCount: 88,
    totalConversionsCount: 6,
    totalPointsEarned: 1500,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class ReferralLinkGeneratorService {
  getAll(): ReferralLinkItem[] {
    return storageService.getItem<ReferralLinkItem[]>(STORAGE_KEY, INITIAL_REFERRAL_LINKS);
  }
}

export const referralLinkGeneratorService = new ReferralLinkGeneratorService();
