/**
 * Campaign A/B Test Variant Splitter & Statistical Significance Service
 */

import { storageService } from './storageService';

export interface CampaignVariant {
  id: string;
  testTitle: string;
  variantASubject: string;
  variantAOpenRatePct: number;
  variantBSubject: string;
  variantBOpenRatePct: number;
  winningVariant?: 'Variant A' | 'Variant B' | 'Inconclusive';
  isAutoWinnerPromoted: boolean;
}

const STORAGE_KEY = 'crm_campaign_ab_tests';

export const INITIAL_AB_TESTS: CampaignVariant[] = [
  {
    id: 'ab-101',
    testTitle: 'Spring Promo Subject Line Split Test',
    variantASubject: '20% Off Spring Collection Starts Today!',
    variantAOpenRatePct: 42.1,
    variantBSubject: 'Your VIP 20% Off Voucher Code Inside...',
    variantBOpenRatePct: 58.6,
    winningVariant: 'Variant B',
    isAutoWinnerPromoted: true,
  },
  {
    id: 'ab-102',
    testTitle: 'Win-Back Discount Offer Amount Split Test',
    variantASubject: 'We Miss You! Take 15% Off Your Next Order',
    variantAOpenRatePct: 31.4,
    variantBSubject: 'We Miss You! Here is $15 Store Credit',
    variantBOpenRatePct: 49.2,
    winningVariant: 'Variant B',
    isAutoWinnerPromoted: true,
  },
];

export class CampaignVariantSplitterService {
  getAll(): CampaignVariant[] {
    return storageService.getItem<CampaignVariant[]>(STORAGE_KEY, INITIAL_AB_TESTS);
  }

  createTest(test: Omit<CampaignVariant, 'id' | 'variantAOpenRatePct' | 'variantBOpenRatePct' | 'winningVariant'>): CampaignVariant {
    const list = this.getAll();
    const item: CampaignVariant = {
      ...test,
      id: `ab-${Date.now()}`,
      variantAOpenRatePct: 0,
      variantBOpenRatePct: 0,
      winningVariant: 'Inconclusive',
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const campaignVariantSplitterService = new CampaignVariantSplitterService();
