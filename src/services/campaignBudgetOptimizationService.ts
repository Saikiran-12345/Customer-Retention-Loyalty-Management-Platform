/**
 * Marketing Campaign Budget Allocation & Rebalancing Service
 */

import { storageService } from './storageService';

export interface CampaignBudgetAllocation {
  id: string;
  channelName: string;
  currentMonthlyBudgetUsd: number;
  recommendedMonthlyBudgetUsd: number;
  projectedRoasUpliftPct: number;
  allocationStatus: 'optimized' | 'rebalancing_recommended' | 'underfunded';
}

const STORAGE_KEY = 'crm_campaign_budgets';

export const INITIAL_BUDGET_ALLOCATIONS: CampaignBudgetAllocation[] = [
  {
    id: 'bud-1',
    channelName: 'Email Loyalty Broadcasts',
    currentMonthlyBudgetUsd: 1500.0,
    recommendedMonthlyBudgetUsd: 2800.0,
    projectedRoasUpliftPct: 24.5,
    allocationStatus: 'underfunded',
  },
  {
    id: 'bud-2',
    channelName: 'Paid Social Acquisition Ads',
    currentMonthlyBudgetUsd: 8000.0,
    recommendedMonthlyBudgetUsd: 6500.0,
    projectedRoasUpliftPct: 12.0,
    allocationStatus: 'rebalancing_recommended',
  },
];

export class CampaignBudgetOptimizationService {
  getAll(): CampaignBudgetAllocation[] {
    return storageService.getItem<CampaignBudgetAllocation[]>(STORAGE_KEY, INITIAL_BUDGET_ALLOCATIONS);
  }
}

export const campaignBudgetOptimizationService = new CampaignBudgetOptimizationService();
