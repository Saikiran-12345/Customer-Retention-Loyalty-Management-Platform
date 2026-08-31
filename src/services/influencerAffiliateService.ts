/**
 * Social Influencer Loyalty & Affiliate Campaign Service
 */

import { storageService } from './storageService';

export interface InfluencerPartner {
  id: string;
  influencerName: string;
  socialHandle: string;
  promoCode: string;
  commissionRatePct: number;
  totalOrdersDrivenCount: number;
  totalAttributedRevenueUsd: number;
  payoutStatus: 'active' | 'pending_settlement' | 'paused';
}

const STORAGE_KEY = 'crm_influencer_partners';

export const INITIAL_INFLUENCERS: InfluencerPartner[] = [
  {
    id: 'inf-1',
    influencerName: 'Jessica Style',
    socialHandle: '@jessicastyle_official',
    promoCode: 'JESSICA20',
    commissionRatePct: 10,
    totalOrdersDrivenCount: 340,
    totalAttributedRevenueUsd: 48500.0,
    payoutStatus: 'active',
  },
  {
    id: 'inf-2',
    influencerName: 'Tech Reviews Daily',
    socialHandle: '@techdaily',
    promoCode: 'TECH15',
    commissionRatePct: 12,
    totalOrdersDrivenCount: 195,
    totalAttributedRevenueUsd: 32400.0,
    payoutStatus: 'active',
  },
];

export class InfluencerAffiliateService {
  getAll(): InfluencerPartner[] {
    return storageService.getItem<InfluencerPartner[]>(STORAGE_KEY, INITIAL_INFLUENCERS);
  }
}

export const influencerAffiliateService = new InfluencerAffiliateService();
