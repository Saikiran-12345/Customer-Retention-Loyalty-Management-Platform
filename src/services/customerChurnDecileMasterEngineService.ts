/**
 * Customer Churn Decile Master Risk Matrix & Playbook Router Service
 */

import { storageService } from './storageService';

export interface ChurnDecileMasterItem {
  id: string;
  decileRank: string; // e.g. "Decile 1 (Top 10% Risk)"
  riskScoreRange: string; // e.g. "90 - 100"
  memberCount: number;
  totalLtvAtRiskUsd: number;
  assignedPlaybookCode: string;
  autoEscalateStatus: 'escalated' | 'monitoring';
}

const STORAGE_KEY = 'crm_churn_decile_master_items';

export const INITIAL_DECILE_MASTER_ITEMS: ChurnDecileMasterItem[] = [
  {
    id: 'dec-mst-1',
    decileRank: 'Decile 1 (Top 10% Risk)',
    riskScoreRange: '90 - 100',
    memberCount: 38,
    totalLtvAtRiskUsd: 45000.0,
    assignedPlaybookCode: 'PB-EXEC-DIAMOND-01',
    autoEscalateStatus: 'escalated',
  },
  {
    id: 'dec-mst-2',
    decileRank: 'Decile 2 (80 - 89 Risk)',
    riskScoreRange: '80 - 89',
    memberCount: 72,
    totalLtvAtRiskUsd: 68000.0,
    assignedPlaybookCode: 'PB-WINBACK-GOLD-02',
    autoEscalateStatus: 'escalated',
  },
];

export class CustomerChurnDecileMasterEngineService {
  getAll(): ChurnDecileMasterItem[] {
    return storageService.getItem<ChurnDecileMasterItem[]>(STORAGE_KEY, INITIAL_DECILE_MASTER_ITEMS);
  }
}

export const customerChurnDecileMasterEngineService = new CustomerChurnDecileMasterEngineService();
