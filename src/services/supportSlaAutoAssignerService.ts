/**
 * Support Ticket SLA Breach Escalation & Auto-Assigner Service
 */

import { storageService } from './storageService';

export interface TicketAutoAssignRule {
  id: string;
  ruleTitle: string;
  tierTarget: 'Diamond' | 'Platinum' | 'Gold' | 'All';
  assignedAgentGroup: 'VIP Concierge Team' | 'Senior Tier 2 Tech Support' | 'Billing Help Desk';
  autoEscalateAfterMinutes: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_support_auto_assign';

export const INITIAL_AUTO_ASSIGN_RULES: TicketAutoAssignRule[] = [
  {
    id: 'assign-1',
    ruleTitle: 'Diamond VIP Direct Escalation to Concierge Desk',
    tierTarget: 'Diamond',
    assignedAgentGroup: 'VIP Concierge Team',
    autoEscalateAfterMinutes: 15,
    isActive: true,
  },
  {
    id: 'assign-2',
    ruleTitle: 'Platinum Tier Technical Auto-Assigner',
    tierTarget: 'Platinum',
    assignedAgentGroup: 'Senior Tier 2 Tech Support',
    autoEscalateAfterMinutes: 30,
    isActive: true,
  },
];

export class SupportSlaAutoAssignerService {
  getAll(): TicketAutoAssignRule[] {
    return storageService.getItem<TicketAutoAssignRule[]>(STORAGE_KEY, INITIAL_AUTO_ASSIGN_RULES);
  }

  createRule(rule: Omit<TicketAutoAssignRule, 'id'>): TicketAutoAssignRule {
    const list = this.getAll();
    const item: TicketAutoAssignRule = {
      ...rule,
      id: `assign-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const supportSlaAutoAssignerService = new SupportSlaAutoAssignerService();
