/**
 * CSAT Resolution Time Benchmark Efficiency Evaluator Engine
 */

import { CsatBenchmarkMetric } from '../services/csatResolutionBenchmarkService';

export interface DepartmentEfficiencyRating {
  departmentName: string;
  efficiencyTier: 'Top Performing' | 'On Target' | 'Needs Improvement';
  recommendedImprovement: string;
}

/**
 * Rates support department efficiency based on resolution time and CSAT scores
 */
export function evaluateDepartmentEfficiency(metrics: CsatBenchmarkMetric[]): DepartmentEfficiencyRating[] {
  return metrics.map(m => {
    let efficiencyTier: DepartmentEfficiencyRating['efficiencyTier'] = 'On Target';
    let recommendedImprovement = 'Maintain current SLA benchmarks.';

    if (m.customerSatisfactionScoreAvg >= 4.7 && m.firstContactResolutionRatePct >= 90) {
      efficiencyTier = 'Top Performing';
      recommendedImprovement = 'Share best practices with other support tiers.';
    } else if (m.averageResolutionTimeHours > 5.0 || m.firstContactResolutionRatePct < 80) {
      efficiencyTier = 'Needs Improvement';
      recommendedImprovement = 'Implement automated Macro templates to boost first-contact resolution.';
    }

    return {
      departmentName: m.departmentName,
      efficiencyTier,
      recommendedImprovement,
    };
  });
}
