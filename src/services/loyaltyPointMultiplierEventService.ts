/**
 * Real-Time Loyalty Multiplier Event Audit Service
 */

import { storageService } from './storageService';

export interface MultiplierEventItem {
  id: string;
  customerCode: string;
  customerName: string;
  basePointsEarned: number;
  multiplierFactor: number;
  finalBonusPointsAwarded: number;
  promotionEventName: string;
  processedAt: string;
}

const STORAGE_KEY = 'crm_multiplier_event_logs';

export const INITIAL_MULTIPLIER_EVENTS: MultiplierEventItem[] = [
  {
    id: 'mult-evt-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    basePointsEarned: 145,
    multiplierFactor: 2.0,
    finalBonusPointsAwarded: 290,
    promotionEventName: 'Weekend Double Points Flash Sale',
    processedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mult-evt-2',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    basePointsEarned: 220,
    multiplierFactor: 1.5,
    finalBonusPointsAwarded: 330,
    promotionEventName: 'Diamond VIP Tier Perpetual Multiplier',
    processedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPointMultiplierEventService {
  getAll(): MultiplierEventItem[] {
    return storageService.getItem<MultiplierEventItem[]>(STORAGE_KEY, INITIAL_MULTIPLIER_EVENTS);
  }
}

export const loyaltyPointMultiplierEventService = new LoyaltyPointMultiplierEventService();
