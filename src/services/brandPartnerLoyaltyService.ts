/**
 * Brand Partner Affiliate Reward & Marketplace Service
 */

import { storageService } from './storageService';

export interface BrandPartnerReward {
  id: string;
  brandName: string;
  logoUrl?: string;
  perkDescription: string;
  category: 'travel' | 'dining' | 'entertainment' | 'fashion' | 'tech';
  pointsRequired: number;
  voucherCodeFormat: string;
  partnerWebsite: string;
  isActive: boolean;
  totalVouchersIssued: number;
}

const STORAGE_KEY = 'crm_brand_partner_rewards';

export const INITIAL_BRAND_PARTNERS: BrandPartnerReward[] = [
  {
    id: 'bp-1',
    brandName: 'Starbucks Coffee',
    perkDescription: '$10 Digital Gift e-Voucher Card',
    category: 'dining',
    pointsRequired: 800,
    voucherCodeFormat: 'SBX-XXXX-YYYY',
    partnerWebsite: 'https://starbucks.com',
    isActive: true,
    totalVouchersIssued: 142,
  },
  {
    id: 'bp-2',
    brandName: 'Delta Air Lines',
    perkDescription: '500 SkyMiles Bonus Points Credit',
    category: 'travel',
    pointsRequired: 1500,
    voucherCodeFormat: 'DAL-XXXX-ZZZZ',
    partnerWebsite: 'https://delta.com',
    isActive: true,
    totalVouchersIssued: 85,
  },
  {
    id: 'bp-3',
    brandName: 'Uber Eats',
    perkDescription: '$15 Food Order Delivery Credit',
    category: 'dining',
    pointsRequired: 1000,
    voucherCodeFormat: 'UBER-XXXX-1122',
    partnerWebsite: 'https://ubereats.com',
    isActive: true,
    totalVouchersIssued: 210,
  },
];

export class BrandPartnerLoyaltyService {
  getAll(): BrandPartnerReward[] {
    return storageService.getItem<BrandPartnerReward[]>(STORAGE_KEY, INITIAL_BRAND_PARTNERS);
  }

  addPartner(item: Omit<BrandPartnerReward, 'id' | 'totalVouchersIssued'>): BrandPartnerReward {
    const list = this.getAll();
    const partner: BrandPartnerReward = {
      ...item,
      id: `bp-${Date.now()}`,
      totalVouchersIssued: 0,
    };

    list.unshift(partner);
    storageService.setItem(STORAGE_KEY, list);
    return partner;
  }
}

export const brandPartnerLoyaltyService = new BrandPartnerLoyaltyService();
