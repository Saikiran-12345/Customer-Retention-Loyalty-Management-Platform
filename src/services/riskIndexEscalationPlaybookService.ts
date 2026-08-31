/**
 * Churn Risk Escalation Playbook & Task Assignment Service
 */

import { storageService } from './storageService';

export interface ChurnEscalationTask {
  id: string;
  customerCode: string;
  customerName: string;
  riskScore: number;
  assignedAccountManager: string;
  playbookActionRequired: string;
  taskDueDate: string;
  isCompleted: boolean;
}

const STORAGE_KEY = 'crm_risk_escalation_tasks';

export const INITIAL_RISK_TASKS: ChurnEscalationTask[] = [
  {
    id: 'risk-tsk-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    riskScore: 78,
    assignedAccountManager: 'Senior Retention Specialist (Alex)',
    playbookActionRequired: 'Personalized phone call + $25 retention discount credit.',
    taskDueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: false,
  },
  {
    id: 'risk-tsk-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    riskScore: 72,
    assignedAccountManager: 'Account Executive (David)',
    playbookActionRequired: 'Dispatch 1.5x points multiplier reactivation email.',
    taskDueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: false,
  },
];

export class RiskIndexEscalationPlaybookService {
  getAll(): ChurnEscalationTask[] {
    return storageService.getItem<ChurnEscalationTask[]>(STORAGE_KEY, INITIAL_RISK_TASKS);
  }

  completeTask(id: string): ChurnEscalationTask | null {
    const list = this.getAll();
    const item = list.find(t => t.id === id);
    if (!item) return null;

    item.isCompleted = true;
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const riskIndexEscalationPlaybookService = new RiskIndexEscalationPlaybookService();
