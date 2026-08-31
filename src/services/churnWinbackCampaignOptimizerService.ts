/**
 * Churn Mitigation Playbook Yield Optimization Service
 */

import { storageService } from './storageService';

export interface PlaybookYieldOptimizationItem {
  id: string;
  playbookName: string;
  targetedChurnRiskSegment: string;
  mitigationSuccessRatePct: number;
  averageNetRoiPercentage: number;
  recommendationStatus: 'optimal' | 'increase_budget' | 'underperforming';
}

const STORAGE_KEY = 'crm_playbook_optimizations';

export const INITIAL_PLAYBOOK_OPTIMIZATIONS: PlaybookYieldOptimizationItem[] = [
  {
    id: 'opt-pb-1',
    playbookName: 'VIP High-Margin Executive Outreach & $50 Gift Card',
    targetedChurnRiskSegment: 'Diamond & Platinum (>65 Risk)',
    mitigationSuccessRatePct: 62.4,
    averageNetRoiPercentage: 340,
    recommendationStatus: 'increase_budget',
  },
  {
    id: 'opt-pb-2',
    playbookName: '60-Day Inactive 15% Off Discount Coupon Sequence',
    targetedChurnRiskSegment: 'Silver & Gold (45-60 Risk)',
    mitigationSuccessRatePct: 41.8,
    averageNetRoiPercentage: 195,
    recommendationStatus: 'optimal',
  },
];

export class ChurnWinbackCampaignOptimizerService {
  getAll(): PlaybookYieldOptimizationItem[] {
    return storageService.getItem<PlaybookYieldOptimizationItem[]>(STORAGE_KEY, INITIAL_PLAYBOOK_OPTIMIZATIONS);
  }
}

export const churnWinbackCampaignOptimizerService = new ChurnWinbackCampaignOptimizerService();
