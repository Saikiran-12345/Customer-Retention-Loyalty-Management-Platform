/**
 * Customer Loyalty Point Top-Up Purchase Ledger Service
 */

import { storageService } from './storageService';

export interface PointsPurchaseTransaction {
  id: string;
  customerCode: string;
  customerName: string;
  pointsPurchasedCount: number;
  paymentAmountUsd: number;
  paymentMethod: 'credit_card' | 'apple_pay' | 'paypal';
  transactionStatus: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

const STORAGE_KEY = 'crm_points_purchases';

export const INITIAL_POINTS_PURCHASES: PointsPurchaseTransaction[] = [
  {
    id: 'topup-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    pointsPurchasedCount: 1000,
    paymentAmountUsd: 20.0,
    paymentMethod: 'credit_card',
    transactionStatus: 'completed',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'topup-2',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    pointsPurchasedCount: 2500,
    paymentAmountUsd: 45.0,
    paymentMethod: 'apple_pay',
    transactionStatus: 'completed',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class PointsPurchaseLedgerService {
  getAll(): PointsPurchaseTransaction[] {
    return storageService.getItem<PointsPurchaseTransaction[]>(STORAGE_KEY, INITIAL_POINTS_PURCHASES);
  }
}

export const pointsPurchaseLedgerService = new PointsPurchaseLedgerService();
