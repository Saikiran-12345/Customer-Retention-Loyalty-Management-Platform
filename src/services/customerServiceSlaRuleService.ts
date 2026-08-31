/**
 * Customer Support Service Level Agreement (SLA) Escalation Rules Service
 */

import { storageService } from './storageService';

export interface ServiceSlaRule {
  id: string;
  ruleTitle: string;
  customerTierTarget: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  firstResponseTimeSlaHours: number; // e.g. 1, 4, 12, 24 hours
  resolutionTimeSlaHours: number; // e.g. 4, 12, 24, 48 hours
  escalationChannel: 'email' | 'slack' | 'sms' | 'pager';
  autoAssignManager: boolean;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_service_sla_rules';

export const INITIAL_SERVICE_SLA_RULES: ServiceSlaRule[] = [
  {
    id: 'sla-rule-1',
    ruleTitle: 'Diamond VIP Escalation SLA Rule',
    customerTierTarget: 'Diamond',
    firstResponseTimeSlaHours: 1,
    resolutionTimeSlaHours: 4,
    escalationChannel: 'sms',
    autoAssignManager: true,
    isActive: true,
  },
  {
    id: 'sla-rule-2',
    ruleTitle: 'Gold & Platinum Support SLA Rule',
    customerTierTarget: 'Gold',
    firstResponseTimeSlaHours: 4,
    resolutionTimeSlaHours: 12,
    escalationChannel: 'email',
    autoAssignManager: false,
    isActive: true,
  },
  {
    id: 'sla-rule-3',
    ruleTitle: 'Standard Member Support SLA Rule',
    customerTierTarget: 'Bronze',
    firstResponseTimeSlaHours: 12,
    resolutionTimeSlaHours: 48,
    escalationChannel: 'email',
    autoAssignManager: false,
    isActive: true,
  },
];

export class CustomerServiceSlaRuleService {
  getAll(): ServiceSlaRule[] {
    return storageService.getItem<ServiceSlaRule[]>(STORAGE_KEY, INITIAL_SERVICE_SLA_RULES);
  }

  createRule(data: Omit<ServiceSlaRule, 'id'>): ServiceSlaRule {
    const list = this.getAll();
    const item: ServiceSlaRule = {
      ...data,
      id: `sla-rule-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerServiceSlaRuleService = new CustomerServiceSlaRuleService();
