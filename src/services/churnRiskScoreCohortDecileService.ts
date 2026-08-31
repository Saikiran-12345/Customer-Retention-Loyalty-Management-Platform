/**
 * Customer Churn Risk Decile Distribution Service
 */

import { storageService } from './storageService';

export interface ChurnDecileGroup {
  id: string;
  decileBand: 'Decile 1 (Top Risk 90-100)' | 'Decile 2 (80-89)' | 'Decile 3 (70-79)' | 'Decile 4-10 (Low Risk)';
  customerCount: number;
  totalLtvAtRiskUsd: number;
  recommendedMitigationPlaybook: string;
}

const STORAGE_KEY = 'crm_churn_deciles';

export const INITIAL_CHURN_DECILES: ChurnDecileGroup[] = [
  {
    id: 'decile-1',
    decileBand: 'Decile 1 (Top Risk 90-100)',
    customerCount: 38,
    totalLtvAtRiskUsd: 45000.0,
    recommendedMitigationPlaybook: 'VIP Executive Outreach + $50 Gift Card',
  },
  {
    id: 'decile-2',
    decileBand: 'Decile 2 (80-89)',
    customerCount: 72,
    totalLtvAtRiskUsd: 68000.0,
    recommendedMitigationPlaybook: 'Automated 20% Off Win-Back Sequence',
  },
];

export class ChurnRiskScoreCohortDecileService {
  getAll(): ChurnDecileGroup[] {
    return storageService.getItem<ChurnDecileGroup[]>(STORAGE_KEY, INITIAL_CHURN_DECILES);
  }
}

export const churnRiskScoreCohortDecileService = new ChurnRiskScoreCohortDecileService();
