/**
 * Loyalty Multiplier Flash Event Audit Ledger Service
 */

import { storageService } from './storageService';

export interface MultiplierFlashAuditItem {
  id: string;
  flashEventTitle: string;
  multiplierRate: number;
  totalPointsAwarded: number;
  participatingMembersCount: number;
  auditStatus: 'verified' | 'pending';
}

const STORAGE_KEY = 'crm_multiplier_flash_audits';

export const INITIAL_FLASH_AUDITS: MultiplierFlashAuditItem[] = [
  {
    id: 'fl-aud-1',
    flashEventTitle: 'Black Friday 2.5x Points Acceleration',
    multiplierRate: 2.5,
    totalPointsAwarded: 145000,
    participatingMembersCount: 850,
    auditStatus: 'verified',
  },
  {
    id: 'fl-aud-2',
    flashEventTitle: 'Electronics Launch Triple Points (3.0x)',
    multiplierRate: 3.0,
    totalPointsAwarded: 92000,
    participatingMembersCount: 420,
    auditStatus: 'verified',
  },
];

export class LoyaltyMultiplierAccelerationEventAuditService {
  getAll(): MultiplierFlashAuditItem[] {
    return storageService.getItem<MultiplierFlashAuditItem[]>(STORAGE_KEY, INITIAL_FLASH_AUDITS);
  }
}

export const loyaltyMultiplierAccelerationEventAuditService = new LoyaltyMultiplierAccelerationEventAuditService();
