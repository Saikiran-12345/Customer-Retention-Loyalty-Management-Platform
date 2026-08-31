/**
 * Workflow Automation Rule & Trigger Configurator Service
 */

import { storageService } from './storageService';

export interface WorkflowRule {
  id: string;
  name: string;
  triggerEvent: 'churn_risk_high' | 'tier_upgraded' | 'nps_detractor' | 'points_expiring' | 'first_order_completed';
  actionType: 'send_email' | 'issue_coupon' | 'grant_points' | 'create_task' | 'trigger_webhook';
  actionPayload: Record<string, any>;
  isActive: boolean;
  totalExecutions: number;
  lastExecutedAt?: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_workflow_rules';

export const INITIAL_WORKFLOW_RULES: WorkflowRule[] = [
  {
    id: 'wf-1',
    name: 'Auto-Send $15 Winback Coupon on High Churn Risk',
    triggerEvent: 'churn_risk_high',
    actionType: 'issue_coupon',
    actionPayload: { couponCode: 'WINBACK15', discountValue: 15, expiryDays: 14 },
    isActive: true,
    totalExecutions: 84,
    lastExecutedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'wf-2',
    name: 'Auto-Grant 500 Welcome Bonus Points on Gold Upgrade',
    triggerEvent: 'tier_upgraded',
    actionType: 'grant_points',
    actionPayload: { bonusPoints: 500, tierRequired: 'Gold' },
    isActive: true,
    totalExecutions: 32,
    lastExecutedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class WorkflowAutomationService {
  getAll(): WorkflowRule[] {
    return storageService.getItem<WorkflowRule[]>(STORAGE_KEY, INITIAL_WORKFLOW_RULES);
  }

  createWorkflow(data: Omit<WorkflowRule, 'id' | 'totalExecutions' | 'createdAt'>): WorkflowRule {
    const list = this.getAll();
    const rule: WorkflowRule = {
      ...data,
      id: `wf-${Date.now()}`,
      totalExecutions: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(rule);
    storageService.setItem(STORAGE_KEY, list);
    return rule;
  }
}

export const workflowAutomationService = new WorkflowAutomationService();
