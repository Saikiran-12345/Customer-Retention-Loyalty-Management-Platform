/**
 * Feedback Taxonomy Department Routing & Auto-Assign Service
 */

import { storageService } from './storageService';

export interface DepartmentRoutingRule {
  id: string;
  taxonomyKeyword: string;
  targetDepartment: 'Logistics & Warehouse' | 'VIP Customer Care' | 'Billing & Finance' | 'Quality Control';
  assignedTeamLead: string;
  autoEscalationMinutes: number;
}

const STORAGE_KEY = 'crm_dept_routing_rules';

export const INITIAL_DEPT_ROUTING_RULES: DepartmentRoutingRule[] = [
  {
    id: 'dept-rt-1',
    taxonomyKeyword: 'Box Damaged / Freight',
    targetDepartment: 'Logistics & Warehouse',
    assignedTeamLead: 'Warehouse Lead (Dave)',
    autoEscalationMinutes: 60,
  },
  {
    id: 'dept-rt-2',
    taxonomyKeyword: 'Point Multiplier Billing Issue',
    targetDepartment: 'Billing & Finance',
    assignedTeamLead: 'Finance Desk (Rachel)',
    autoEscalationMinutes: 30,
  },
];

export class FeedbackDepartmentRoutingService {
  getAll(): DepartmentRoutingRule[] {
    return storageService.getItem<DepartmentRoutingRule[]>(STORAGE_KEY, INITIAL_DEPT_ROUTING_RULES);
  }
}

export const feedbackDepartmentRoutingService = new FeedbackDepartmentRoutingService();
