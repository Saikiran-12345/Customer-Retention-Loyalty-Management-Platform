/**
 * Loyalty Multiplier Expiration Warning Service
 */

import { storageService } from './storageService';

export interface MultiplierExpiryWarningItem {
  id: string;
  promotionTitle: string;
  multiplierFactor: number;
  hoursRemainingToExpiry: number; // e.g. 12 hrs
  affectedMembersCount: number;
  warningDispatched: boolean;
}

const STORAGE_KEY = 'crm_multiplier_expiry_warnings';

export const INITIAL_MULTIPLIER_EXPIRIES: MultiplierExpiryWarningItem[] = [
  {
    id: 'exp-warn-1',
    promotionTitle: 'Weekend Double Points Flash Promotion',
    multiplierFactor: 2.0,
    hoursRemainingToExpiry: 12,
    affectedMembersCount: 850,
    warningDispatched: true,
  },
  {
    id: 'exp-warn-2',
    promotionTitle: 'Electronics Triple Points Flash Special',
    multiplierFactor: 3.0,
    hoursRemainingToExpiry: 24,
    affectedMembersCount: 420,
    warningDispatched: true,
  },
];

export class LoyaltyMultiplierExpiryWarningService {
  getAll(): MultiplierExpiryWarningItem[] {
    return storageService.getItem<MultiplierExpiryWarningItem[]>(STORAGE_KEY, INITIAL_MULTIPLIER_EXPIRIES);
  }
}

export const loyaltyMultiplierExpiryWarningService = new LoyaltyMultiplierExpiryWarningService();
