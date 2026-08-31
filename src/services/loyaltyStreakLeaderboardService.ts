/**
 * Loyalty Monthly Purchase Streak & Leaderboard Service
 */

import { storageService } from './storageService';

export interface LeaderboardMember {
  id: string;
  rankPosition: number;
  customerCode: string;
  customerName: string;
  monthlyConsecutiveStreak: number; // e.g. 5 consecutive months
  pointsMultiplierBonus: number; // e.g. 1.75x
  currentQuarterPoints: number;
  badgeLevel: 'Gold Streak Master' | 'Silver Streak Champ' | 'Bronze Streak';
}

const STORAGE_KEY = 'crm_streak_leaderboard';

export const INITIAL_LEADERBOARD_MEMBERS: LeaderboardMember[] = [
  {
    id: 'lead-1',
    rankPosition: 1,
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    monthlyConsecutiveStreak: 8,
    pointsMultiplierBonus: 2.0,
    currentQuarterPoints: 4850,
    badgeLevel: 'Gold Streak Master',
  },
  {
    id: 'lead-2',
    rankPosition: 2,
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    monthlyConsecutiveStreak: 5,
    pointsMultiplierBonus: 1.5,
    currentQuarterPoints: 3200,
    badgeLevel: 'Gold Streak Master',
  },
  {
    id: 'lead-3',
    rankPosition: 3,
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    monthlyConsecutiveStreak: 3,
    pointsMultiplierBonus: 1.25,
    currentQuarterPoints: 2150,
    badgeLevel: 'Silver Streak Champ',
  },
];

export class LoyaltyStreakLeaderboardService {
  getAll(): LeaderboardMember[] {
    return storageService.getItem<LeaderboardMember[]>(STORAGE_KEY, INITIAL_LEADERBOARD_MEMBERS);
  }
}

export const loyaltyStreakLeaderboardService = new LoyaltyStreakLeaderboardService();
