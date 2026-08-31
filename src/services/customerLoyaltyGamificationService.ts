/**
 * Gamification Badges, Achievements & Challenge Milestones Service
 */

import { storageService } from './storageService';

export interface GamificationBadge {
  id: string;
  badgeTitle: string;
  category: 'purchase_streak' | 'referral_champion' | 'csat_promoter' | 'vip_spender';
  description: string;
  iconName: string;
  bonusPointsReward: number;
  requiredTargetValue: number;
  unlockedCount: number;
}

const STORAGE_KEY = 'crm_loyalty_badges';

export const INITIAL_BADGES: GamificationBadge[] = [
  {
    id: 'badge-1',
    badgeTitle: '3-Month Purchase Streak Master',
    category: 'purchase_streak',
    description: 'Placed at least 1 order per month for 3 consecutive months.',
    iconName: 'Flame',
    bonusPointsReward: 300,
    requiredTargetValue: 3,
    unlockedCount: 84,
  },
  {
    id: 'badge-2',
    badgeTitle: 'Super Advocate Referral Champion',
    category: 'referral_champion',
    description: 'Successfully referred 3 or more new purchasing customers.',
    iconName: 'UserCheck',
    bonusPointsReward: 500,
    requiredTargetValue: 3,
    unlockedCount: 42,
  },
  {
    id: 'badge-3',
    badgeTitle: '5-Star Promoter Feedback Hero',
    category: 'csat_promoter',
    description: 'Submitted 5-star rating feedback on 2 separate surveys.',
    iconName: 'Star',
    bonusPointsReward: 200,
    requiredTargetValue: 2,
    unlockedCount: 110,
  },
  {
    id: 'badge-4',
    badgeTitle: 'High Roller VIP Spender',
    category: 'vip_spender',
    description: 'Achieved over $2,500 total lifetime spend.',
    iconName: 'Crown',
    bonusPointsReward: 1000,
    requiredTargetValue: 2500,
    unlockedCount: 29,
  },
];

export class CustomerLoyaltyGamificationService {
  getAll(): GamificationBadge[] {
    return storageService.getItem<GamificationBadge[]>(STORAGE_KEY, INITIAL_BADGES);
  }

  addBadge(data: Omit<GamificationBadge, 'id' | 'unlockedCount'>): GamificationBadge {
    const list = this.getAll();
    const item: GamificationBadge = {
      ...data,
      id: `badge-${Date.now()}`,
      unlockedCount: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerLoyaltyGamificationService = new CustomerLoyaltyGamificationService();
