/**
 * Executive Churn Escalation SLA SLA Tracking Service
 */

import { storageService } from './storageService';

export interface ExecutiveSlaItem {
  id: string;
  accountName: string;
  tier: string;
  grossMarginAtRiskUsd: number;
  assignedExecutive: string;
  escalationOpenHours: number;
  maxSlaAllowedHours: number;
  status: 'within_sla' | 'escalated_to_vp' | 'resolved';
}

const STORAGE_KEY = 'crm_exec_sla';

export const INITIAL_EXEC_SLA: ExecutiveSlaItem[] = [
  {
    id: 'exec-sla-1',
    accountName: 'Elena Rostova (Diamond)',
    tier: 'Diamond',
    grossMarginAtRiskUsd: 2450.0,
    assignedExecutive: 'VP Customer Success (Sarah)',
    escalationOpenHours: 2.5,
    maxSlaAllowedHours: 4.0,
    status: 'within_sla',
  },
  {
    id: 'exec-sla-2',
    accountName: 'Michael Chen (Gold)',
    tier: 'Gold',
    grossMarginAtRiskUsd: 1890.0,
    assignedExecutive: 'Account Director (David)',
    escalationOpenHours: 5.2,
    maxSlaAllowedHours: 8.0,
    status: 'within_sla',
  },
];

export class RiskIndexExecutiveSlaService {
  getAll(): ExecutiveSlaItem[] {
    return storageService.getItem<ExecutiveSlaItem[]>(STORAGE_KEY, INITIAL_EXEC_SLA);
  }
}

export const riskIndexExecutiveSlaService = new RiskIndexExecutiveSlaService();
