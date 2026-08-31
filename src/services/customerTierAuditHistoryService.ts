/**
 * Customer Tier Upgrade History & Audit Service
 */

import { storageService } from './storageService';

export interface TierAuditRecord {
  id: string;
  customerCode: string;
  customerName: string;
  previousTier: string;
  newTier: string;
  changeReason: 'spend_threshold_reached' | 'orders_threshold_reached' | 'manual_override' | 'grace_period_expired';
  performedBy: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_tier_audit_history';

export const INITIAL_TIER_AUDITS: TierAuditRecord[] = [
  {
    id: 'aud-t-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    previousTier: 'Silver',
    newTier: 'Gold',
    changeReason: 'spend_threshold_reached',
    performedBy: 'System Auto Evaluator',
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'aud-t-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    previousTier: 'Gold',
    newTier: 'Platinum',
    changeReason: 'spend_threshold_reached',
    performedBy: 'System Auto Evaluator',
    timestamp: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'aud-t-3',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    previousTier: 'Platinum',
    newTier: 'Diamond',
    changeReason: 'orders_threshold_reached',
    performedBy: 'Admin (saikiran)',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerTierAuditHistoryService {
  getAll(): TierAuditRecord[] {
    return storageService.getItem<TierAuditRecord[]>(STORAGE_KEY, INITIAL_TIER_AUDITS);
  }

  logTierChange(record: Omit<TierAuditRecord, 'id' | 'timestamp'>): TierAuditRecord {
    const list = this.getAll();
    const item: TierAuditRecord = {
      ...record,
      id: `aud-t-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerTierAuditHistoryService = new CustomerTierAuditHistoryService();
