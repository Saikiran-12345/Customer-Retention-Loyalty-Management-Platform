/**
 * Customer Churn Risk Index Longitudinal Trend Engine
 */

export interface ChurnTrendPoint {
  monthLabel: string;
  averageChurnRiskScore: number;
  atRiskMemberCount: number;
  mitigatedMemberCount: number;
}

/**
 * Generates monthly churn risk trajectory data
 */
export function calculateChurnRiskTrends(): ChurnTrendPoint[] {
  return [
    { monthLabel: 'Jan', averageChurnRiskScore: 48, atRiskMemberCount: 120, mitigatedMemberCount: 45 },
    { monthLabel: 'Feb', averageChurnRiskScore: 44, atRiskMemberCount: 110, mitigatedMemberCount: 52 },
    { monthLabel: 'Mar', averageChurnRiskScore: 41, atRiskMemberCount: 95, mitigatedMemberCount: 60 },
    { monthLabel: 'Apr', averageChurnRiskScore: 38, atRiskMemberCount: 88, mitigatedMemberCount: 68 },
    { monthLabel: 'May', averageChurnRiskScore: 35, atRiskMemberCount: 76, mitigatedMemberCount: 74 },
    { monthLabel: 'Jun', averageChurnRiskScore: 32, atRiskMemberCount: 65, mitigatedMemberCount: 82 },
  ];
}
