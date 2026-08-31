/**
 * VIP Lifetime Tier Guarantee & Courtesy Override Lock Service
 */

import { storageService } from './storageService';

export interface TierLockManagerRecord {
  id: string;
  customerCode: string;
  customerName: string;
  lockedTier: 'Diamond VIP' | 'Platinum Executive' | 'Gold Premier';
  qualificationReason: 'spend_milestone_10k' | '5_year_loyalty_anniversary' | 'executive_courtesy_override';
  grantedByAdmin: string;
  grantedDate: string;
  isLifetimeGuaranteed: boolean;
}

const STORAGE_KEY = 'crm_tier_lock_manager_records';

export const INITIAL_TIER_LOCK_MANAGER_RECORDS: TierLockManagerRecord[] = [
  {
    id: 'lck-mgr-1',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    lockedTier: 'Diamond VIP',
    qualificationReason: 'spend_milestone_10k',
    grantedByAdmin: 'Super Admin (Saikiran)',
    grantedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isLifetimeGuaranteed: true,
  },
  {
    id: 'lck-mgr-2',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    lockedTier: 'Gold Premier',
    qualificationReason: '5_year_loyalty_anniversary',
    grantedByAdmin: 'VIP Manager (Jordan)',
    grantedDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isLifetimeGuaranteed: true,
  },
];

export class LoyaltyTierPerpetualLockManagerService {
  getAll(): TierLockManagerRecord[] {
    return storageService.getItem<TierLockManagerRecord[]>(STORAGE_KEY, INITIAL_TIER_LOCK_MANAGER_RECORDS);
  }

  grantLock(record: Omit<TierLockManagerRecord, 'id' | 'grantedDate' | 'isLifetimeGuaranteed'>): TierLockManagerRecord {
    const list = this.getAll();
    const created: TierLockManagerRecord = {
      ...record,
      id: `lck-mgr-${Date.now()}`,
      grantedDate: new Date().toISOString().split('T')[0],
      isLifetimeGuaranteed: true,
    };

    list.unshift(created);
    storageService.setItem(STORAGE_KEY, list);
    return created;
  }
}

export const loyaltyTierPerpetualLockManagerService = new LoyaltyTierPerpetualLockManagerService();
