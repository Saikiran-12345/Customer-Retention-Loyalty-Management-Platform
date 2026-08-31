/**
 * Win-Back Offer Conversion Yield Evaluator Engine
 */

import { WinbackYieldMetric } from '../services/winbackOfferYieldService';

export interface WinbackOfferEfficiencyRating {
  offerType: string;
  efficiencyTier: 'High ROI Winner' | 'Moderate Yield' | 'Low Yield';
  recommendation: string;
}

/**
 * Ranks win-back discount offers by net incremental profit yield
 */
export function rankWinbackOfferYields(metrics: WinbackYieldMetric[]): WinbackOfferEfficiencyRating[] {
  return metrics.map(m => {
    let efficiencyTier: WinbackOfferEfficiencyRating['efficiencyTier'] = 'Moderate Yield';
    let recommendation = 'Maintain current win-back offer.';

    if (m.conversionYieldPct >= 40 || m.incrementalNetProfitUsd >= 10000) {
      efficiencyTier = 'High ROI Winner';
      recommendation = 'Promote this offer to top priority in dormant win-back campaigns.';
    } else if (m.conversionYieldPct < 20) {
      efficiencyTier = 'Low Yield';
      recommendation = 'Replace with bonus loyalty points incentive.';
    }

    return {
      offerType: m.offerType,
      efficiencyTier,
      recommendation,
    };
  });
}
