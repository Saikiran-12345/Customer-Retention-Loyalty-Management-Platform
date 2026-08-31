/**
 * Customer Churn Early Warning Matrix & Real-Time Risk Monitor Service
 */

import { storageService } from './storageService';

export interface ChurnEarlyWarningItem {
  id: string;
  customerCode: string;
  customerName: string;
  customerTier: string;
  churnRiskScore: number; // 0 - 100
  daysInactive: number;
  npsRating?: number;
  openSupportTicketsCount: number;
  primaryRiskTrigger: 'inactivity_spike' | 'detractor_nps' | 'sla_breach_complaint' | 'cart_abandonment';
  assignedRetentionAgent: string;
  recommendedPlaybook: string;
  escalationStatus: 'escalated_to_manager' | 'playbook_active' | 'resolved';
}

const STORAGE_KEY = 'crm_churn_early_warning_matrix';

export const INITIAL_CHURN_WARNING_MATRIX: ChurnEarlyWarningItem[] = [
  {
    id: 'ch-warn-101',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    customerTier: 'Diamond',
    churnRiskScore: 88,
    daysInactive: 52,
    npsRating: 3,
    openSupportTicketsCount: 2,
    primaryRiskTrigger: 'detractor_nps',
    assignedRetentionAgent: 'Senior Manager (Jordan)',
    recommendedPlaybook: 'VIP Executive Outreach & $50 Gift Voucher',
    escalationStatus: 'escalated_to_manager',
  },
  {
    id: 'ch-warn-102',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    customerTier: 'Gold',
    churnRiskScore: 74,
    daysInactive: 68,
    npsRating: 6,
    openSupportTicketsCount: 1,
    primaryRiskTrigger: 'inactivity_spike',
    assignedRetentionAgent: 'Retention Specialist (Alex)',
    recommendedPlaybook: 'Automated 20% Off Win-Back Coupon Sequence',
    escalationStatus: 'playbook_active',
  },
  {
    id: 'ch-warn-103',
    customerCode: 'CUST-1005',
    customerName: 'David Kim',
    customerTier: 'Silver',
    churnRiskScore: 62,
    daysInactive: 45,
    npsRating: 5,
    openSupportTicketsCount: 0,
    primaryRiskTrigger: 'inactivity_spike',
    assignedRetentionAgent: 'Retention Desk (Sam)',
    recommendedPlaybook: 'Double Points Weekend Flash Promo Trigger',
    escalationStatus: 'playbook_active',
  },
];

export class CustomerChurnEarlyWarningMatrixService {
  getAll(): ChurnEarlyWarningItem[] {
    return storageService.getItem<ChurnEarlyWarningItem[]>(STORAGE_KEY, INITIAL_CHURN_WARNING_MATRIX);
  }

  resolveRiskItem(id: string): ChurnEarlyWarningItem | null {
    const list = this.getAll();
    const item = list.find(c => c.id === id);
    if (!item) return null;

    item.escalationStatus = 'resolved';
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerChurnEarlyWarningMatrixService = new CustomerChurnEarlyWarningMatrixService();
