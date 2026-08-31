/**
 * Customer Churn Decile Risk Score Playbook Router Service
 */

import { storageService } from './storageService';

export interface ChurnDecileRouterRecord {
  id: string;
  decileBand: string;
  memberCount: number;
  ltvAtRiskUsd: number;
  assignedPlaybookCode: string;
  autoEscalationStatus: 'escalated' | 'monitoring';
}

const STORAGE_KEY = 'crm_churn_decile_router_records';

export const INITIAL_DECILE_ROUTER_RECORDS: ChurnDecileRouterRecord[] = [
  {
    id: 'dec-rtr-1',
    decileBand: 'Decile 1 (Top 10% Risk)',
    memberCount: 38,
    ltvAtRiskUsd: 45000.0,
    assignedPlaybookCode: 'PB-EXEC-DIAMOND-01',
    autoEscalationStatus: 'escalated',
  },
  {
    id: 'dec-rtr-2',
    decileBand: 'Decile 2 (80 - 89 Risk)',
    memberCount: 72,
    ltvAtRiskUsd: 68000.0,
    assignedPlaybookCode: 'PB-WINBACK-GOLD-02',
    autoEscalationStatus: 'escalated',
  },
];

export class ChurnRiskScoreDecileRouterService {
  getAll(): ChurnDecileRouterRecord[] {
    return storageService.getItem<ChurnDecileRouterRecord[]>(STORAGE_KEY, INITIAL_DECILE_ROUTER_RECORDS);
  }
}

export const churnRiskScoreDecileRouterService = new ChurnRiskScoreDecileRouterService();
