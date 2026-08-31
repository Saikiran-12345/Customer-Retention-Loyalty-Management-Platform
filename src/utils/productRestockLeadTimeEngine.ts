/**
 * Supplier Freight Lead Time & Delay Risk Prediction Engine
 */

import { RestockPredictionItem } from '../services/productRestockLeadTimeService';

export interface RestockLeadTimeSummary {
  categoryName: string;
  totalLeadTimeDays: number;
  delayRiskCategory: 'Low Delay Risk' | 'Moderate Risk' | 'High Bottleneck Risk';
}

/**
 * Evaluates supplier freight lead time delay risks
 */
export function evaluateRestockLeadTimes(items: RestockPredictionItem[]): RestockLeadTimeSummary[] {
  return items.map(item => {
    let delayRiskCategory: RestockLeadTimeSummary['delayRiskCategory'] = 'Low Delay Risk';
    if (item.riskOfDelayPct >= 25.0) delayRiskCategory = 'High Bottleneck Risk';
    else if (item.riskOfDelayPct >= 15.0) delayRiskCategory = 'Moderate Risk';

    return {
      categoryName: item.categoryName,
      totalLeadTimeDays: item.totalLeadTimeDays,
      delayRiskCategory,
    };
  });
}
