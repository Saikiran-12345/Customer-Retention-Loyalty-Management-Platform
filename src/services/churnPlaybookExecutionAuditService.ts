/**
 * Churn Mitigation Playbook Execution & SLA Audit Service
 */

import { storageService } from './storageService';

export interface PlaybookExecutionAuditRecord {
  id: string;
  playbookName: string;
  targetedCustomerCode: string;
  targetedCustomerName: string;
  executionStatus: 'triggered' | 'voucher_delivered' | 'reengaged' | 'expired';
  executedAt: string;
}

const STORAGE_KEY = 'crm_playbook_execution_audits';

export const INITIAL_PLAYBOOK_EXEC_AUDITS: PlaybookExecutionAuditRecord[] = [
  {
    id: 'pb-exec-1',
    playbookName: 'VIP Executive Outreach & $50 Gift Card',
    targetedCustomerCode: 'CUST-1004',
    targetedCustomerName: 'Marcus Vance',
    executionStatus: 'voucher_delivered',
    executedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pb-exec-2',
    playbookName: '60-Day Inactive 15% Off Discount Coupon Sequence',
    targetedCustomerCode: 'CUST-1002',
    targetedCustomerName: 'Michael Chen',
    executionStatus: 'reengaged',
    executedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class ChurnPlaybookExecutionAuditService {
  getAll(): PlaybookExecutionAuditRecord[] {
    return storageService.getItem<PlaybookExecutionAuditRecord[]>(STORAGE_KEY, INITIAL_PLAYBOOK_EXEC_AUDITS);
  }
}

export const churnPlaybookExecutionAuditService = new ChurnPlaybookExecutionAuditService();
