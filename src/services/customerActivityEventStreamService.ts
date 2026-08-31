/**
 * Real-Time Customer Activity Event Stream Audit Service
 */

import { storageService } from './storageService';

export interface CustomerActivityEvent {
  id: string;
  customerCode: string;
  customerName: string;
  eventType: 'login' | 'page_view' | 'add_to_cart' | 'checkout_completed' | 'points_redeemed' | 'review_submitted';
  eventDescription: string;
  ipAddress: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_activity_events';

export const INITIAL_ACTIVITY_EVENTS: CustomerActivityEvent[] = [
  {
    id: 'evt-1001',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    eventType: 'checkout_completed',
    eventDescription: 'Completed order #ORD-9912 ($145.00). Earned 145 loyalty points.',
    ipAddress: '192.168.1.45',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'evt-1002',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    eventType: 'points_redeemed',
    eventDescription: 'Redeemed 500 points for $10 discount voucher code.',
    ipAddress: '10.0.0.82',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: 'evt-1003',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    eventType: 'review_submitted',
    eventDescription: 'Submitted 5-star product review for "Wireless Noise Canceling Headphones".',
    ipAddress: '172.16.0.12',
    timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
];

export class CustomerActivityEventStreamService {
  getAll(): CustomerActivityEvent[] {
    return storageService.getItem<CustomerActivityEvent[]>(STORAGE_KEY, INITIAL_ACTIVITY_EVENTS);
  }

  logEvent(evt: Omit<CustomerActivityEvent, 'id' | 'timestamp'>): CustomerActivityEvent {
    const list = this.getAll();
    const item: CustomerActivityEvent = {
      ...evt,
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerActivityEventStreamService = new CustomerActivityEventStreamService();
