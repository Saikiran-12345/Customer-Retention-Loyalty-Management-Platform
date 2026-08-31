/**
 * Support Ticket Priority Escalation Queue Service
 */

import { storageService } from './storageService';

export interface PriorityEscalationTicket {
  id: string;
  ticketNumber: string;
  customerName: string;
  customerTier: 'Diamond' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  escalationReason: 'vip_tier_complaint' | 'payment_dispute' | 'shipping_delay' | 'points_discrepancy';
  openTimeHours: number;
  assignedManager: string;
  priorityLevel: 'urgent' | 'high' | 'normal';
}

const STORAGE_KEY = 'crm_priority_escalation_queue';

export const INITIAL_PRIORITY_ESCALATIONS: PriorityEscalationTicket[] = [
  {
    id: 'esc-tkt-1',
    ticketNumber: 'TKT-9912',
    customerName: 'Elena Rostova',
    customerTier: 'Diamond',
    escalationReason: 'vip_tier_complaint',
    openTimeHours: 1.2,
    assignedManager: 'VP Support (Sarah)',
    priorityLevel: 'urgent',
  },
  {
    id: 'esc-tkt-2',
    ticketNumber: 'TKT-8812',
    customerName: 'Michael Chen',
    customerTier: 'Gold',
    escalationReason: 'payment_dispute',
    openTimeHours: 4.5,
    assignedManager: 'Support Manager (Jordan)',
    priorityLevel: 'high',
  },
];

export class SupportPriorityEscalationQueueService {
  getAll(): PriorityEscalationTicket[] {
    return storageService.getItem<PriorityEscalationTicket[]>(STORAGE_KEY, INITIAL_PRIORITY_ESCALATIONS);
  }
}

export const supportPriorityEscalationQueueService = new SupportPriorityEscalationQueueService();
