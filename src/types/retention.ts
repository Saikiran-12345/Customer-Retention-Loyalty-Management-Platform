/**
 * Retention domain types: churn risk, cohorts, inactive rules, win-back strategies
 */

export type ChurnRiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface RetentionRiskFactor {
  factor: string;
  weight: number;
  score: number; // 0 to 100
  description: string;
}

export interface CustomerRetentionProfile {
  customerId: string;
  customerName: string;
  email: string;
  phone: string;
  daysSinceLastPurchase: number;
  daysSinceLastActivity: number;
  purchaseFrequencyMonths: number;
  churnRiskLevel: ChurnRiskLevel;
  churnRiskScore: number; // 0 - 100
  riskFactors: RetentionRiskFactor[];
  suggestedAction: string;
  lastContactedAt?: string | null;
}

export interface CohortMetric {
  cohortMonth: string; // e.g. "2024-01"
  initialCount: number;
  retentionByMonth: number[]; // percentage remaining at M0, M1, M2, M3...
}

export interface RetentionOverviewStats {
  retentionRate: number; // percentage e.g. 84.5%
  churnRate: number; // percentage e.g. 15.5%
  activeCustomersCount: number;
  inactiveCustomersCount: number;
  atRiskCustomersCount: number;
  criticalRiskCount: number;
  winBackSuccessRate: number;
  avgDaysBetweenPurchases: number;
}
