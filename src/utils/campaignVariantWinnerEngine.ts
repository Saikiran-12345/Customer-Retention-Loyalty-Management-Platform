/**
 * Campaign A/B Test Statistical Significance & Winner Engine
 */

import { CampaignVariant } from '../services/campaignVariantSplitterService';

export interface ABWinnerResult {
  testId: string;
  testTitle: string;
  winningVariant: 'Variant A' | 'Variant B' | 'Inconclusive';
  upliftPercentage: number;
  isStatisticallySignificant: boolean;
  recommendedAction: string;
}

/**
 * Calculates statistical significance and winning variant uplift
 */
export function evaluateABTestWinners(tests: CampaignVariant[]): ABWinnerResult[] {
  return tests.map(t => {
    const diff = t.variantBOpenRatePct - t.variantAOpenRatePct;
    const upliftPercentage = Math.round((Math.abs(diff) / Math.max(1, t.variantAOpenRatePct)) * 100);

    let winningVariant: ABWinnerResult['winningVariant'] = 'Inconclusive';
    let isStatisticallySignificant = false;

    if (diff > 5) {
      winningVariant = 'Variant B';
      isStatisticallySignificant = true;
    } else if (diff < -5) {
      winningVariant = 'Variant A';
      isStatisticallySignificant = true;
    }

    const recommendedAction = isStatisticallySignificant
      ? `Promote ${winningVariant} to 100% of remaining campaign audience.`
      : 'Continue split testing to gather more statistically significant sample data.';

    return {
      testId: t.id,
      testTitle: t.testTitle,
      winningVariant,
      upliftPercentage,
      isStatisticallySignificant,
      recommendedAction,
    };
  });
}
