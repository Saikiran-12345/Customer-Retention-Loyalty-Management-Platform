/**
 * Loyalty Member Purchase Streak Leaderboard Service
 */

import { storageService } from './storageService';

export interface StreakLeaderboardItem {
  id: string;
  rankIndex: number;
  customerCode: string;
  customerName: string;
  consecutiveMonthsStreak: number;
  totalStreakPointsBonus: number;
  badgeLevelTitle: string;
}

const STORAGE_KEY = 'crm_streak_leaderboard_items';

export const INITIAL_STREAK_LEADERBOARD_ITEMS: StreakLeaderboardItem[] = [
  {
    id: 'strk-ld-1',
    rankIndex: 1,
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    consecutiveMonthsStreak: 18,
    totalStreakPointsBonus: 4500,
    badgeLevelTitle: 'Diamond Master Streak Badge',
  },
  {
    id: 'strk-ld-2',
    rankIndex: 2,
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    consecutiveMonthsStreak: 12,
    totalStreakPointsBonus: 3000,
    badgeLevelTitle: 'Platinum Streak Master',
  },
];

export class CustomerLoyaltyStreakLeaderboardRegistryService {
  getAll(): StreakLeaderboardItem[] {
    return storageService.getItem<StreakLeaderboardItem[]>(STORAGE_KEY, INITIAL_STREAK_LEADERBOARD_ITEMS);
  }
}

export const customerLoyaltyStreakLeaderboardRegistryService = new CustomerLoyaltyStreakLeaderboardRegistryService();
