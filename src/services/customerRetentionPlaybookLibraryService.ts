/**
 * Customer Retention Playbook Library & Automation Execution Registry Service
 */

import { storageService } from './storageService';

export interface RetentionPlaybookLibraryItem {
  id: string;
  playbookCode: string;
  playbookTitle: string;
  targetRiskSegment: string;
  triggerEventCondition: string;
  actionIncentiveGranted: string;
  historicalSuccessRatePct: number;
  totalExecutionsCount: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_retention_playbook_library';

export const INITIAL_PLAYBOOK_LIBRARY_ITEMS: RetentionPlaybookLibraryItem[] = [
  {
    id: 'lib-pb-1',
    playbookCode: 'PB-EXEC-DIAMOND-01',
    playbookTitle: 'Diamond VIP Executive Outreach & $50 Concierge Voucher',
    targetRiskSegment: 'Diamond Tier (>70 Churn Risk)',
    triggerEventCondition: 'Inactivity >= 45 Days OR Detractor NPS Score <= 5',
    actionIncentiveGranted: '$50 VIP Concierge Voucher (VIP50CONCIERGE)',
    historicalSuccessRatePct: 68.5,
    totalExecutionsCount: 145,
    isActive: true,
  },
  {
    id: 'lib-pb-2',
    playbookCode: 'PB-WINBACK-GOLD-02',
    playbookTitle: 'Gold Tier Automated 20% Off Re-engagement Sequence',
    targetRiskSegment: 'Gold & Platinum Tier (50-70 Risk)',
    triggerEventCondition: 'Inactivity >= 60 Days',
    actionIncentiveGranted: '20% Off Coupon + 500 Bonus Points',
    historicalSuccessRatePct: 48.2,
    totalExecutionsCount: 380,
    isActive: true,
  },
  {
    id: 'lib-pb-3',
    playbookCode: 'PB-RENEWAL-BOOST-03',
    playbookTitle: 'Annual Membership Expiry Renewal Incentive',
    targetRiskSegment: 'All Members (30 Days Before Expiry)',
    triggerEventCondition: 'Tier Expiry Date Within 30 Days',
    actionIncentiveGranted: '1,000 Bonus Points Upon Renewal',
    historicalSuccessRatePct: 82.4,
    totalExecutionsCount: 920,
    isActive: true,
  },
];

export class CustomerRetentionPlaybookLibraryService {
  getAll(): RetentionPlaybookLibraryItem[] {
    return storageService.getItem<RetentionPlaybookLibraryItem[]>(STORAGE_KEY, INITIAL_PLAYBOOK_LIBRARY_ITEMS);
  }

  createPlaybook(item: Omit<RetentionPlaybookLibraryItem, 'id' | 'totalExecutionsCount' | 'historicalSuccessRatePct'>): RetentionPlaybookLibraryItem {
    const list = this.getAll();
    const created: RetentionPlaybookLibraryItem = {
      ...item,
      id: `lib-pb-${Date.now()}`,
      historicalSuccessRatePct: 0,
      totalExecutionsCount: 0,
    };

    list.unshift(created);
    storageService.setItem(STORAGE_KEY, list);
    return created;
  }
}

export const customerRetentionPlaybookLibraryService = new CustomerRetentionPlaybookLibraryService();
