/**
 * Tier Downgrade Warning & At-Risk Expiration Digest Service
 */

import { storageService } from './storageService';

export interface TierDegradationDigestItem {
  id: string;
  customerCode: string;
  customerName: string;
  currentTier: string;
  projectedDowngradeTier: string;
  daysRemainingBeforeDowngrade: number;
  spendRequiredToMaintainTier: number;
  warningEmailStatus: 'sent' | 'pending' | 'failed';
  createdAt: string;
}

const STORAGE_KEY = 'crm_tier_degradation_digests';

export const INITIAL_DEGRADATION_ITEMS: TierDegradationDigestItem[] = [
  {
    id: 'deg-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    currentTier: 'Gold',
    projectedDowngradeTier: 'Silver',
    daysRemainingBeforeDowngrade: 12,
    spendRequiredToMaintainTier: 240.0,
    warningEmailStatus: 'sent',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class TierDegradationWarningService {
  getAll(): TierDegradationDigestItem[] {
    return storageService.getItem<TierDegradationDigestItem[]>(STORAGE_KEY, INITIAL_DEGRADATION_ITEMS);
  }
}

export const tierDegradationWarningService = new TierDegradationWarningService();
