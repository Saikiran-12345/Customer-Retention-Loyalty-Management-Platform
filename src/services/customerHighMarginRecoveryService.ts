/**
 * High-Margin At-Risk Customer Account Recovery Service
 */

import { storageService } from './storageService';

export interface HighMarginAccount {
  id: string;
  customerCode: string;
  customerName: string;
  lifetimeGrossMarginValue: number;
  churnRiskScore: number;
  assignedExecutive: string;
  recoveryOfferStatus: 'pending_contact' | 'offer_sent' | 'recovered' | 'declined';
  lastContacted: string;
}

const STORAGE_KEY = 'crm_high_margin_recovery';

export const INITIAL_HIGH_MARGIN_ACCOUNTS: HighMarginAccount[] = [
  {
    id: 'hm-101',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    lifetimeGrossMarginValue: 2450.0,
    churnRiskScore: 68,
    assignedExecutive: 'VP Customer Success (Sarah)',
    recoveryOfferStatus: 'offer_sent',
    lastContacted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'hm-102',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    lifetimeGrossMarginValue: 1890.0,
    churnRiskScore: 72,
    assignedExecutive: 'Account Director (David)',
    recoveryOfferStatus: 'pending_contact',
    lastContacted: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerHighMarginRecoveryService {
  getAll(): HighMarginAccount[] {
    return storageService.getItem<HighMarginAccount[]>(STORAGE_KEY, INITIAL_HIGH_MARGIN_ACCOUNTS);
  }

  updateStatus(id: string, newStatus: HighMarginAccount['recoveryOfferStatus']): HighMarginAccount | null {
    const list = this.getAll();
    const item = list.find(h => h.id === id);
    if (!item) return null;

    item.recoveryOfferStatus = newStatus;
    item.lastContacted = new Date().toISOString();

    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerHighMarginRecoveryService = new CustomerHighMarginRecoveryService();
