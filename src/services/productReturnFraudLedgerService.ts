/**
 * Return Abuse & Wardrobing Fraud Audit Ledger Service
 */

import { storageService } from './storageService';

export interface ReturnFraudItem {
  id: string;
  customerCode: string;
  customerName: string;
  totalReturnsIn30Days: number;
  returnToOrderRatioPct: number; // e.g. 85%
  riskCategory: 'High Wardrobing Risk' | 'Moderate Abuse' | 'Normal';
  actionStatus: 'flagged_for_review' | 'return_privileges_suspended' | 'cleared';
}

const STORAGE_KEY = 'crm_return_fraud_ledger';

export const INITIAL_RETURN_FRAUD_ITEMS: ReturnFraudItem[] = [
  {
    id: 'rf-1',
    customerCode: 'CUST-1008',
    customerName: 'Rachel Green',
    totalReturnsIn30Days: 8,
    returnToOrderRatioPct: 88.5,
    riskCategory: 'High Wardrobing Risk',
    actionStatus: 'flagged_for_review',
  },
  {
    id: 'rf-2',
    customerCode: 'CUST-1009',
    customerName: 'Tom Holland',
    totalReturnsIn30Days: 4,
    returnToOrderRatioPct: 60.0,
    riskCategory: 'Moderate Abuse',
    actionStatus: 'cleared',
  },
];

export class ProductReturnFraudLedgerService {
  getAll(): ReturnFraudItem[] {
    return storageService.getItem<ReturnFraudItem[]>(STORAGE_KEY, INITIAL_RETURN_FRAUD_ITEMS);
  }
}

export const productReturnFraudLedgerService = new ProductReturnFraudLedgerService();
