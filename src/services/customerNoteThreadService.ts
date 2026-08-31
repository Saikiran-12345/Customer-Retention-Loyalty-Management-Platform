/**
 * Internal Support Agent Customer Notes & Threading Service
 */

import { storageService } from './storageService';

export interface CustomerNoteThreadItem {
  id: string;
  customerId: string;
  customerName: string;
  authorAgent: string;
  noteText: string;
  category: 'general' | 'call_log' | 'escalation' | 'vip_request' | 'billing';
  isPinned: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_customer_note_threads';

export const INITIAL_NOTE_THREADS: CustomerNoteThreadItem[] = [
  {
    id: 'note-1',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    authorAgent: 'Sarah Jenkins',
    noteText: 'Customer requested priority shipping upgrade on all future electronics orders.',
    category: 'vip_request',
    isPinned: true,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'note-2',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    authorAgent: 'Sarah Jenkins',
    noteText: 'Spoke on phone regarding delayed order shipment #ORD-9910. Issued $15 store credit voucher.',
    category: 'call_log',
    isPinned: false,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerNoteThreadService {
  getAll(): CustomerNoteThreadItem[] {
    return storageService.getItem<CustomerNoteThreadItem[]>(STORAGE_KEY, INITIAL_NOTE_THREADS);
  }

  getByCustomerId(customerId: string): CustomerNoteThreadItem[] {
    return this.getAll().filter(n => n.customerId === customerId);
  }

  addNote(
    customerId: string,
    customerName: string,
    noteText: string,
    category: CustomerNoteThreadItem['category'],
    isPinned: boolean = false,
    authorAgent: string = 'Sarah Jenkins'
  ): CustomerNoteThreadItem {
    const threads = this.getAll();
    const item: CustomerNoteThreadItem = {
      id: `note-${Date.now()}`,
      customerId,
      customerName,
      authorAgent,
      noteText,
      category,
      isPinned,
      createdAt: new Date().toISOString(),
    };

    threads.unshift(item);
    storageService.setItem(STORAGE_KEY, threads);
    return item;
  }
}

export const customerNoteThreadService = new CustomerNoteThreadService();
