/**
 * Customer Win-Back Re-Engagement Velocity Service
 */

import { storageService } from './storageService';

export interface WinbackVelocityItem {
  id: string;
  campaignSequenceName: string;
  averageDaysToReengage: number; // e.g. 4.2 days
  conversionVelocityTier: 'Rapid Re-Engagement' | 'Moderate' | 'Slow Re-Engagement';
  reengagedCount: number;
}

const STORAGE_KEY = 'crm_winback_velocities';

export const INITIAL_WINBACK_VELOCITIES: WinbackVelocityItem[] = [
  {
    id: 'vel-1',
    campaignSequenceName: 'VIP 500 Bonus Points Immediate Flash Outreach',
    averageDaysToReengage: 2.1,
    conversionVelocityTier: 'Rapid Re-Engagement',
    reengagedCount: 210,
  },
  {
    id: 'vel-2',
    campaignSequenceName: 'Standard 15% Off Email Sequence',
    averageDaysToReengage: 6.8,
    conversionVelocityTier: 'Moderate',
    reengagedCount: 145,
  },
];

export class WinbackConversionVelocityService {
  getAll(): WinbackVelocityItem[] {
    return storageService.getItem<WinbackVelocityItem[]>(STORAGE_KEY, INITIAL_WINBACK_VELOCITIES);
  }
}

export const winbackConversionVelocityService = new WinbackConversionVelocityService();
