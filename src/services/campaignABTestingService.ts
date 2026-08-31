/**
 * Campaign A/B Split Test Management Service
 */

import { storageService } from './storageService';
import { ABVariantTestPayload, ABTestAnalysisResult, analyzeCampaignABSplitTest } from '../utils/campaignABTestingEngine';

export interface CampaignABTestExperiment {
  id: string;
  campaignId: string;
  campaignName: string;
  variants: ABVariantTestPayload[];
  status: 'running' | 'completed' | 'paused';
  createdAt: string;
}

const STORAGE_KEY = 'crm_ab_experiments';

export const INITIAL_AB_EXPERIMENTS: CampaignABTestExperiment[] = [
  {
    id: 'ab-exp-1',
    campaignId: 'cmp-101',
    campaignName: 'Win-Back Discount vs Points Offer Split Test',
    status: 'running',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    variants: [
      { variantId: 'var-a', variantName: 'Variant A: 15% Off Discount Coupon', impressionsCount: 1250, conversionsCount: 185, revenueGenerated: 14800 },
      { variantId: 'var-b', variantName: 'Variant B: 500 Bonus Points Voucher', impressionsCount: 1220, conversionsCount: 242, revenueGenerated: 19360 },
    ],
  },
];

export class CampaignABTestingService {
  getAll(): CampaignABTestExperiment[] {
    return storageService.getItem<CampaignABTestExperiment[]>(STORAGE_KEY, INITIAL_AB_EXPERIMENTS);
  }

  analyzeExperiment(experimentId: string): ABTestAnalysisResult | null {
    const list = this.getAll();
    const exp = list.find(e => e.id === experimentId);
    if (!exp) return null;

    return analyzeCampaignABSplitTest(exp.variants);
  }
}

export const campaignABTestingService = new CampaignABTestingService();
