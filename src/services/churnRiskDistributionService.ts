/**
 * Customer Base Churn Risk Bucket Distribution Service
 */

import { storageService } from './storageService';

export interface RiskBucketDistribution {
  id: string;
  riskBand: 'Low Risk (0-30)' | 'Medium Risk (31-60)' | 'High Risk (61-80)' | 'Critical Risk (81-100)';
  totalCustomerCount: number;
  percentageOfBasePct: number;
  totalLtvAtRiskUsd: number;
}

const STORAGE_KEY = 'crm_churn_risk_distribution';

export const INITIAL_RISK_DISTRIBUTION: RiskBucketDistribution[] = [
  {
    id: 'dist-1',
    riskBand: 'Low Risk (0-30)',
    totalCustomerCount: 680,
    percentageOfBasePct: 54.4,
    totalLtvAtRiskUsd: 145000.0,
  },
  {
    id: 'dist-2',
    riskBand: 'Medium Risk (31-60)',
    totalCustomerCount: 380,
    percentageOfBasePct: 30.4,
    totalLtvAtRiskUsd: 84000.0,
  },
  {
    id: 'dist-3',
    riskBand: 'High Risk (61-80)',
    totalCustomerCount: 140,
    percentageOfBasePct: 11.2,
    totalLtvAtRiskUsd: 42000.0,
  },
  {
    id: 'dist-4',
    riskBand: 'Critical Risk (81-100)',
    totalCustomerCount: 50,
    percentageOfBasePct: 4.0,
    totalLtvAtRiskUsd: 18500.0,
  },
];

export class ChurnRiskDistributionService {
  getAll(): RiskBucketDistribution[] {
    return storageService.getItem<RiskBucketDistribution[]>(STORAGE_KEY, INITIAL_RISK_DISTRIBUTION);
  }
}

export const churnRiskDistributionService = new ChurnRiskDistributionService();
