/**
 * Customer Gamification Tier & Milestone Progress Service
 */

import { storageService } from './storageService';

export interface MilestoneProgressItem {
  id: string;
  customerCode: string;
  customerName: string;
  nextMilestoneTitle: string;
  currentProgressPct: number;
  remainingSpendToUnlock: number;
  targetRewardText: string;
}

const STORAGE_KEY = 'crm_milestone_progress';

export const INITIAL_PROGRESS_ITEMS: MilestoneProgressItem[] = [
  {
    id: 'prg-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    nextMilestoneTitle: 'Gold Tier Upgrade ($2,000 Spend)',
    currentProgressPct: 72.5,
    remainingSpendToUnlock: 550.0,
    targetRewardText: '1.5x Point Multiplier + Free Annual Gift',
  },
  {
    id: 'prg-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    nextMilestoneTitle: 'Platinum Tier Upgrade ($5,000 Spend)',
    currentProgressPct: 58.0,
    remainingSpendToUnlock: 2100.0,
    targetRewardText: '2.0x Point Multiplier + Dedicated Account Manager',
  },
];

export class MilestoneGamificationProgressService {
  getAll(): MilestoneProgressItem[] {
    return storageService.getItem<MilestoneProgressItem[]>(STORAGE_KEY, INITIAL_PROGRESS_ITEMS);
  }
}

export const milestoneGamificationProgressService = new MilestoneGamificationProgressService();
