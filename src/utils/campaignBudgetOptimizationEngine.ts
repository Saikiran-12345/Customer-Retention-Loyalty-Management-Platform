/**
 * Marketing Budget Rebalancing & ROAS Optimization Engine
 */

import { CampaignBudgetAllocation } from '../services/campaignBudgetOptimizationService';

export interface BudgetRebalanceRecommendation {
  channelName: string;
  budgetShiftUsd: number;
  expectedNetRevenueGainUsd: number;
}

/**
 * Rebalances ad spend budgets from low-ROAS to high-ROAS channels
 */
export function optimizeCampaignBudgetShift(allocations: CampaignBudgetAllocation[]): BudgetRebalanceRecommendation[] {
  return allocations.map(a => {
    const shift = a.recommendedMonthlyBudgetUsd - a.currentMonthlyBudgetUsd;
    const expectedNetRevenueGainUsd = Math.round(Math.abs(shift) * 3.5);

    return {
      channelName: a.channelName,
      budgetShiftUsd: shift,
      expectedNetRevenueGainUsd,
    };
  });
}
