/**
 * Gamification Quests, Badges & Challenge Engine Service
 */

import { storageService } from './storageService';

export interface GamificationQuestItem {
  id: string;
  questTitle: string;
  questCategory: 'purchase_streak' | 'referral_milestone' | 'review_submission' | 'social_share';
  bonusRewardPoints: number; // e.g. 500 PTS
  completedCount: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_gamification_quests';

export const INITIAL_GAMIFICATION_QUESTS: GamificationQuestItem[] = [
  {
    id: 'qst-1',
    questTitle: 'Complete 3 Orders in 30 Days (Monthly Streak Challenge)',
    questCategory: 'purchase_streak',
    bonusRewardPoints: 500,
    completedCount: 680,
    isActive: true,
  },
  {
    id: 'qst-2',
    questTitle: 'Refer 2 Verified Advocates to VIP Club',
    questCategory: 'referral_milestone',
    bonusRewardPoints: 1000,
    completedCount: 240,
    isActive: true,
  },
];

export class LoyaltyProgramGamificationEngineService {
  getAll(): GamificationQuestItem[] {
    return storageService.getItem<GamificationQuestItem[]>(STORAGE_KEY, INITIAL_GAMIFICATION_QUESTS);
  }
}

export const loyaltyProgramGamificationEngineService = new LoyaltyProgramGamificationEngineService();
