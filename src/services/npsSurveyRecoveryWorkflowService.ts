/**
 * Net Promoter Score (NPS) Detractor Automated Recovery Action Workflow Service
 */

import { storageService } from './storageService';

export interface NpsRecoveryWorkflowAction {
  id: string;
  customerCode: string;
  customerName: string;
  npsScoreGiven: number;
  detractorFeedbackComments: string;
  assignedSupportAgent: string;
  recoveryVoucherCode: string;
  workflowStatus: 'triggered' | 'in_progress' | 'recovered' | 'closed';
  createdAt: string;
}

const STORAGE_KEY = 'crm_nps_recovery_workflows';

export const INITIAL_NPS_WORKFLOWS: NpsRecoveryWorkflowAction[] = [
  {
    id: 'nps-wf-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    npsScoreGiven: 3,
    detractorFeedbackComments: 'Delivery arrived 4 days late and box was slightly crushed.',
    assignedSupportAgent: 'Senior Support Agent (Jordan)',
    recoveryVoucherCode: 'RECOVER20-9912',
    workflowStatus: 'in_progress',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'nps-wf-2',
    customerCode: 'CUST-1005',
    customerName: 'David Kim',
    npsScoreGiven: 5,
    detractorFeedbackComments: 'Had difficulty applying points discount at checkout screen.',
    assignedSupportAgent: 'Support Agent (Alex)',
    recoveryVoucherCode: 'RECOVER15-8812',
    workflowStatus: 'recovered',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class NpsSurveyRecoveryWorkflowService {
  getAll(): NpsRecoveryWorkflowAction[] {
    return storageService.getItem<NpsRecoveryWorkflowAction[]>(STORAGE_KEY, INITIAL_NPS_WORKFLOWS);
  }

  resolveWorkflow(id: string): NpsRecoveryWorkflowAction | null {
    const list = this.getAll();
    const item = list.find(w => w.id === id);
    if (!item) return null;

    item.workflowStatus = 'recovered';
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const npsSurveyRecoveryWorkflowService = new NpsSurveyRecoveryWorkflowService();
