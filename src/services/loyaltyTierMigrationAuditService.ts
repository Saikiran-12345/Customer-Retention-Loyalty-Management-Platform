/**
 * Membership Tier Migration Historical Ledger Service
 */

import { storageService } from './storageService';

export interface TierMigrationLedgerItem {
  id: string;
  customerCode: string;
  customerName: string;
  migrationType: 'upgrade' | 'downgrade' | 'grace_period_extended';
  fromTier: string;
  toTier: string;
  qualifyingPoints: number;
  qualifyingSpendUsd: number;
  evaluatedAt: string;
}

const STORAGE_KEY = 'crm_tier_migrations';

export const INITIAL_MIGRATIONS: TierMigrationLedgerItem[] = [
  {
    id: 'mig-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    migrationType: 'upgrade',
    fromTier: 'Silver',
    toTier: 'Gold',
    qualifyingPoints: 1250,
    qualifyingSpendUsd: 1450.0,
    evaluatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mig-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    migrationType: 'upgrade',
    fromTier: 'Gold',
    toTier: 'Platinum',
    qualifyingPoints: 2400,
    qualifyingSpendUsd: 2890.0,
    evaluatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyTierMigrationAuditService {
  getAll(): TierMigrationLedgerItem[] {
    return storageService.getItem<TierMigrationLedgerItem[]>(STORAGE_KEY, INITIAL_MIGRATIONS);
  }
}

export const loyaltyTierMigrationAuditService = new LoyaltyTierMigrationAuditService();
