/**
 * Customer Support Queue & Real-Time SLA Monitoring Service
 */

import { storageService } from './storageService';

export interface SupportTicketQueueItem {
  id: string;
  ticketSubject: string;
  customerName: string;
  customerTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  slaOpenHours: number;
  assignedAgent: string;
  status: 'open' | 'pending_customer' | 'resolved';
  createdAt: string;
}

const STORAGE_KEY = 'crm_support_queue';

export const INITIAL_SUPPORT_QUEUE: SupportTicketQueueItem[] = [
  {
    id: 'tkt-101',
    ticketSubject: 'VIP Diamond Reward Redemption Voucher Code Not Applying at Checkout',
    customerName: 'Elena Rostova',
    customerTier: 'Diamond',
    priority: 'urgent',
    slaOpenHours: 0.5,
    assignedAgent: 'Senior Support Agent (Alex)',
    status: 'open',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'tkt-102',
    ticketSubject: 'Question regarding Silver Tier Birthday Bonus Points Allocation',
    customerName: 'Sarah Jenkins',
    customerTier: 'Silver',
    priority: 'medium',
    slaOpenHours: 3.2,
    assignedAgent: 'Support Agent (Jordan)',
    status: 'open',
    createdAt: new Date(Date.now() - 190 * 60 * 1000).toISOString(),
  },
];

export class SupportQueueMonitoringService {
  getAll(): SupportTicketQueueItem[] {
    return storageService.getItem<SupportTicketQueueItem[]>(STORAGE_KEY, INITIAL_SUPPORT_QUEUE);
  }

  resolveTicket(id: string): SupportTicketQueueItem | null {
    const list = this.getAll();
    const item = list.find(t => t.id === id);
    if (!item) return null;

    item.status = 'resolved';
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const supportQueueMonitoringService = new SupportQueueMonitoringService();
