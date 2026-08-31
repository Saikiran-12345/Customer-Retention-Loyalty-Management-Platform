/**
 * Customer Order Dispute & Chargeback Risk Audit Service
 */

import { storageService } from './storageService';

export interface CustomerDisputeRecord {
  id: string;
  customerCode: string;
  customerName: string;
  orderNumber: string;
  disputeReason: 'item_not_received' | 'defective_product' | 'unauthorized_charge' | 'wrong_size';
  disputeAmount: number;
  riskScore: number;
  status: 'under_review' | 'accepted' | 'challenged' | 'resolved';
  createdAt: string;
}

const STORAGE_KEY = 'crm_order_disputes';

export const INITIAL_DISPUTE_RECORDS: CustomerDisputeRecord[] = [
  {
    id: 'disp-101',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    orderNumber: 'ORD-9821',
    disputeReason: 'defective_product',
    disputeAmount: 145.0,
    riskScore: 35,
    status: 'under_review',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'disp-102',
    customerCode: 'CUST-1005',
    customerName: 'David Kim',
    orderNumber: 'ORD-8812',
    disputeReason: 'item_not_received',
    disputeAmount: 220.0,
    riskScore: 78,
    status: 'challenged',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class OrderDisputeRiskService {
  getAll(): CustomerDisputeRecord[] {
    return storageService.getItem<CustomerDisputeRecord[]>(STORAGE_KEY, INITIAL_DISPUTE_RECORDS);
  }

  logDispute(record: Omit<CustomerDisputeRecord, 'id' | 'createdAt'>): CustomerDisputeRecord {
    const list = this.getAll();
    const item: CustomerDisputeRecord = {
      ...record,
      id: `disp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const orderDisputeRiskService = new OrderDisputeRiskService();
