/**
 * Perpetual VIP Loyalty Tier Lock & Qualification Service
 */

import { storageService } from './storageService';

export interface TierPerpetualLockItem {
  id: string;
  customerCode: string;
  customerName: string;
  lockedTier: 'Diamond' | 'Platinum' | 'Gold';
  lockReason: 'lifetime_spend_milestone' | 'executive_courtesy_override' | '5_year_anniversary';
  isPerpetual: boolean;
  grantedAt: string;
}

const STORAGE_KEY = 'crm_tier_perpetual_locks';

export const INITIAL_PERPETUAL_LOCKS: TierPerpetualLockItem[] = [
  {
    id: 'lock-101',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    lockedTier: 'Diamond',
    lockReason: 'lifetime_spend_milestone',
    isPerpetual: true,
    grantedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'lock-102',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    lockedTier: 'Gold',
    lockReason: '5_year_anniversary',
    isPerpetual: true,
    grantedAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyTierPerpetualService {
  getAll(): TierPerpetualLockItem[] {
    return storageService.getItem<TierPerpetualLockItem[]>(STORAGE_KEY, INITIAL_PERPETUAL_LOCKS);
  }
}

export const loyaltyTierPerpetualService = new LoyaltyTierPerpetualService();
