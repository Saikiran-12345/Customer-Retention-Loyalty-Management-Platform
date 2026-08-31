/**
 * Customer Lifetime Milestones & Reward Unlock Service
 */

import { storageService } from './storageService';

export interface CustomerLifetimeMilestoneItem {
  id: string;
  customerCode: string;
  customerName: string;
  milestoneTitle: string; // e.g. "$1,000 Lifetime Spend", "10 Orders Milestone", "1,000 Points Earned"
  milestoneCategory: 'spend' | 'orders' | 'engagement' | 'tenure';
  rewardAwardedText: string;
  achievedAt: string;
}

const STORAGE_KEY = 'crm_lifetime_milestones';

export const INITIAL_LIFETIME_MILESTONES: CustomerLifetimeMilestoneItem[] = [
  {
    id: 'milest-101',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    milestoneTitle: '$1,000 Lifetime Spend Milestone',
    milestoneCategory: 'spend',
    rewardAwardedText: 'Unlocked 500 Bonus Points + VIP Badge',
    achievedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'milest-102',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    milestoneTitle: '20 Orders Milestone',
    milestoneCategory: 'orders',
    rewardAwardedText: 'Unlocked $25 Free Gift Card Voucher',
    achievedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerLifetimeMilestonesService {
  getAll(): CustomerLifetimeMilestoneItem[] {
    return storageService.getItem<CustomerLifetimeMilestoneItem[]>(STORAGE_KEY, INITIAL_LIFETIME_MILESTONES);
  }
}

export const customerLifetimeMilestonesService = new CustomerLifetimeMilestonesService();
