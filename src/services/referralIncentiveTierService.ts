/**
 * Tiered Referral Advocate Bonus Rule Service
 */

import { storageService } from './storageService';

export interface ReferralIncentiveTier {
  id: string;
  tierName: string; // e.g. "Bronze Advocate", "Gold Advocate", "Ambassador"
  minSuccessfulReferrals: number;
  referrerBonusPoints: number;
  refereeDiscountPct: number;
  isVIPExclusive: boolean;
}

const STORAGE_KEY = 'crm_referral_incentive_tiers';

export const INITIAL_REFERRAL_INCENTIVE_TIERS: ReferralIncentiveTier[] = [
  {
    id: 'ref-tier-1',
    tierName: 'Starter Advocate (1-5 Referrals)',
    minSuccessfulReferrals: 1,
    referrerBonusPoints: 250,
    refereeDiscountPct: 10,
    isVIPExclusive: false,
  },
  {
    id: 'ref-tier-2',
    tierName: 'Gold Advocate (6-15 Referrals)',
    minSuccessfulReferrals: 6,
    referrerBonusPoints: 500,
    refereeDiscountPct: 15,
    isVIPExclusive: false,
  },
  {
    id: 'ref-tier-3',
    tierName: 'VIP Brand Ambassador (16+ Referrals)',
    minSuccessfulReferrals: 16,
    referrerBonusPoints: 1000,
    refereeDiscountPct: 20,
    isVIPExclusive: true,
  },
];

export class ReferralIncentiveTierService {
  getAll(): ReferralIncentiveTier[] {
    return storageService.getItem<ReferralIncentiveTier[]>(STORAGE_KEY, INITIAL_REFERRAL_INCENTIVE_TIERS);
  }

  createTier(data: Omit<ReferralIncentiveTier, 'id'>): ReferralIncentiveTier {
    const list = this.getAll();
    const item: ReferralIncentiveTier = {
      ...data,
      id: `ref-tier-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const referralIncentiveTierService = new ReferralIncentiveTierService();
