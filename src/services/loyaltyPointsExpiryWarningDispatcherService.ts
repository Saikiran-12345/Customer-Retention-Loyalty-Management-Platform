/**
 * Loyalty Points Expiration Countdown & SMS Dispatcher Service
 */

import { storageService } from './storageService';

export interface ExpiryDispatcherItem {
  id: string;
  customerCode: string;
  customerName: string;
  expiringPointsBalance: number;
  daysRemainingToExpiry: number;
  smsDispatchStatus: 'sent' | 'pending';
  dispatchedTimestamp: string;
}

const STORAGE_KEY = 'crm_expiry_dispatcher_items';

export const INITIAL_EXPIRY_DISPATCHER_ITEMS: ExpiryDispatcherItem[] = [
  {
    id: 'exp-disp-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    expiringPointsBalance: 450,
    daysRemainingToExpiry: 5,
    smsDispatchStatus: 'sent',
    dispatchedTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'exp-disp-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    expiringPointsBalance: 1200,
    daysRemainingToExpiry: 12,
    smsDispatchStatus: 'sent',
    dispatchedTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPointsExpiryWarningDispatcherService {
  getAll(): ExpiryDispatcherItem[] {
    return storageService.getItem<ExpiryDispatcherItem[]>(STORAGE_KEY, INITIAL_EXPIRY_DISPATCHER_ITEMS);
  }
}

export const loyaltyPointsExpiryWarningDispatcherService = new LoyaltyPointsExpiryWarningDispatcherService();
