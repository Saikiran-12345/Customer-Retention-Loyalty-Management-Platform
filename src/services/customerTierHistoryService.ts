/**
 * Customer Loyalty Tier Migration Audit Service
 */

import { storageService } from './storageService';
import { LoyaltyTierName } from '../types';

export interface TierMigrationLog {
  id: string;
  customerId: string;
  customerName: string;
  previousTier: LoyaltyTierName;
  newTier: LoyaltyTierName;
  reason: string;
  totalSpendAtMigration: number;
  migratedAt: string;
}

const STORAGE_KEY = 'crm_tier_migration_history';

export const INITIAL_TIER_MIGRATIONS: TierMigrationLog[] = [
  {
    id: 'mig-1',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    previousTier: 'Gold',
    newTier: 'Platinum',
    reason: 'Cumulative spend exceeded $2,500 threshold.',
    totalSpendAtMigration: 2850,
    migratedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mig-2',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    previousTier: 'Silver',
    newTier: 'Gold',
    reason: 'Cumulative spend exceeded $1,000 threshold.',
    totalSpendAtMigration: 1250,
    migratedAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerTierHistoryService {
  getAll(): TierMigrationLog[] {
    return storageService.getItem<TierMigrationLog[]>(STORAGE_KEY, INITIAL_TIER_MIGRATIONS);
  }

  logMigration(
    customerId: string,
    customerName: string,
    previousTier: LoyaltyTierName,
    newTier: LoyaltyTierName,
    reason: string,
    totalSpendAtMigration: number
  ): TierMigrationLog {
    const logs = this.getAll();
    const entry: TierMigrationLog = {
      id: `mig-${Date.now()}`,
      customerId,
      customerName,
      previousTier,
      newTier,
      reason,
      totalSpendAtMigration,
      migratedAt: new Date().toISOString(),
    };

    logs.unshift(entry);
    storageService.setItem(STORAGE_KEY, logs);
    return entry;
  }
}

export const customerTierHistoryService = new CustomerTierHistoryService();
