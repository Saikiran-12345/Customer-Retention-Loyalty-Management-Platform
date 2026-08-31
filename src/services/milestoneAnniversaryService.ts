/**
 * Customer Sign-Up & Membership Anniversary Milestone Service
 */

import { storageService } from './storageService';

export interface AnniversaryMilestoneRule {
  id: string;
  milestoneYears: number; // e.g. 1 Year, 2 Years, 5 Years
  rewardType: 'bonus_points' | 'gift_card' | 'exclusive_badge';
  rewardValue: number;
  messageTemplate: string;
  totalTriggered: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_anniversary_milestones';

export const INITIAL_ANNIVERSARY_RULES: AnniversaryMilestoneRule[] = [
  {
    id: 'anniv-1',
    milestoneYears: 1,
    rewardType: 'bonus_points',
    rewardValue: 500,
    messageTemplate: 'Happy 1-Year Loyalty Anniversary! Here is 500 bonus points.',
    totalTriggered: 320,
    isActive: true,
  },
  {
    id: 'anniv-2',
    milestoneYears: 2,
    rewardType: 'gift_card',
    rewardValue: 20,
    messageTemplate: 'Celebrating 2 Years together! Enjoy $20 store credit gift.',
    totalTriggered: 145,
    isActive: true,
  },
];

export class MilestoneAnniversaryService {
  getAll(): AnniversaryMilestoneRule[] {
    return storageService.getItem<AnniversaryMilestoneRule[]>(STORAGE_KEY, INITIAL_ANNIVERSARY_RULES);
  }

  createRule(rule: Omit<AnniversaryMilestoneRule, 'id' | 'totalTriggered'>): AnniversaryMilestoneRule {
    const list = this.getAll();
    const item: AnniversaryMilestoneRule = {
      ...rule,
      id: `anniv-${Date.now()}`,
      totalTriggered: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const milestoneAnniversaryService = new MilestoneAnniversaryService();
