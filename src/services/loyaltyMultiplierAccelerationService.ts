/**
 * Loyalty Points Multiplier Velocity Acceleration Service
 */

import { storageService } from './storageService';

export interface MultiplierAccelerationItem {
  id: string;
  campaignTitle: string;
  acceleratorFactor: number; // e.g. 2.5x
  pointsDistributedCount: number;
  participatingMembersCount: number;
}

const STORAGE_KEY = 'crm_multiplier_accelerations';

export const INITIAL_ACCELERATIONS: MultiplierAccelerationItem[] = [
  {
    id: 'accel-1',
    campaignTitle: 'Black Friday Weekend 2.5x Points Accelerator',
    acceleratorFactor: 2.5,
    pointsDistributedCount: 145000,
    participatingMembersCount: 850,
  },
  {
    id: 'accel-2',
    campaignTitle: 'New Product Launch Triple Points Accelerator (3.0x)',
    acceleratorFactor: 3.0,
    pointsDistributedCount: 92000,
    participatingMembersCount: 420,
  },
];

export class LoyaltyMultiplierAccelerationService {
  getAll(): MultiplierAccelerationItem[] {
    return storageService.getItem<MultiplierAccelerationItem[]>(STORAGE_KEY, INITIAL_ACCELERATIONS);
  }
}

export const loyaltyMultiplierAccelerationService = new LoyaltyMultiplierAccelerationService();
