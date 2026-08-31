/**
 * Loyalty Points Flash Multiplier Accelerator Engine Service
 */

import { storageService } from './storageService';

export interface MultiplierEngineRecord {
  id: string;
  promoTitle: string;
  acceleratorRate: number;
  bonusPointsIssued: number;
  memberEnrolledCount: number;
  status: 'active' | 'completed';
}

const STORAGE_KEY = 'crm_multiplier_engine_records';

export const INITIAL_MULTIPLIER_ENGINE_RECORDS: MultiplierEngineRecord[] = [
  {
    id: 'mult-eng-1',
    promoTitle: 'Black Friday 2.5x Points Accelerator',
    acceleratorRate: 2.5,
    bonusPointsIssued: 145000,
    memberEnrolledCount: 850,
    status: 'completed',
  },
  {
    id: 'mult-eng-2',
    promoTitle: 'Electronics Triple Points Accelerator (3.0x)',
    acceleratorRate: 3.0,
    bonusPointsIssued: 92000,
    memberEnrolledCount: 420,
    status: 'completed',
  },
];

export class LoyaltyPointMultiplierEventAccelerationEngineService {
  getAll(): MultiplierEngineRecord[] {
    return storageService.getItem<MultiplierEngineRecord[]>(STORAGE_KEY, INITIAL_MULTIPLIER_ENGINE_RECORDS);
  }
}

export const loyaltyPointMultiplierEventAccelerationEngineService = new LoyaltyPointMultiplierEventAccelerationEngineService();
