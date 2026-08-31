/**
 * Loyalty Tier Point Multiplier Configuration Audit Service
 */

import { storageService } from './storageService';

export interface MultiplierTierAuditRecord {
  id: string;
  tierName: 'Diamond' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  multiplierRate: number;
  totalPointsDistributedThisMonth: number;
  auditStatus: 'audited_and_valid' | 'override_active';
  lastModifiedBy: string;
}

const STORAGE_KEY = 'crm_multiplier_tier_audits';

export const INITIAL_TIER_AUDIT_RECORDS: MultiplierTierAuditRecord[] = [
  {
    id: 't-aud-1',
    tierName: 'Diamond',
    multiplierRate: 2.0,
    totalPointsDistributedThisMonth: 185000,
    auditStatus: 'audited_and_valid',
    lastModifiedBy: 'System Admin (Saikiran)',
  },
  {
    id: 't-aud-2',
    tierName: 'Gold',
    multiplierRate: 1.5,
    totalPointsDistributedThisMonth: 124000,
    auditStatus: 'audited_and_valid',
    lastModifiedBy: 'System Admin (Saikiran)',
  },
];

export class LoyaltyPointMultiplierTierAuditService {
  getAll(): MultiplierTierAuditRecord[] {
    return storageService.getItem<MultiplierTierAuditRecord[]>(STORAGE_KEY, INITIAL_TIER_AUDIT_RECORDS);
  }
}

export const loyaltyPointMultiplierTierAuditService = new LoyaltyPointMultiplierTierAuditService();
