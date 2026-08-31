/**
 * Retention Playbook ROI Optimization Engine
 */

import { PlaybookYieldOptimizationItem } from '../services/churnWinbackCampaignOptimizerService';

export interface PlaybookRecommendationSummary {
  playbookName: string;
  recommendedAction: string;
  expectedRetentionUpliftPct: number;
}

/**
 * Generates automated optimization recommendations for retention playbooks
 */
export function generatePlaybookOptimizations(items: PlaybookYieldOptimizationItem[]): PlaybookRecommendationSummary[] {
  return items.map(item => {
    let recommendedAction = 'Maintain active playbook execution.';
    let expectedRetentionUpliftPct = 10;

    if (item.averageNetRoiPercentage >= 300) {
      recommendedAction = 'Increase budget allocation & auto-trigger for all high-risk accounts.';
      expectedRetentionUpliftPct = 25;
    } else if (item.mitigationSuccessRatePct < 30) {
      recommendedAction = 'Refactor offer incentive to points bonus.';
      expectedRetentionUpliftPct = 15;
    }

    return {
      playbookName: item.playbookName,
      recommendedAction,
      expectedRetentionUpliftPct,
    };
  });
}
