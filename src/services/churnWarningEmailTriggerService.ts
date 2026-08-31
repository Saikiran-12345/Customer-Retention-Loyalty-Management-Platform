/**
 * Churn Early Warning Automated Email Sequence Service
 */

import { storageService } from './storageService';

export interface ChurnWarningRule {
  id: string;
  ruleTitle: string;
  inactivityDaysTrigger: number; // e.g. 45 days
  emailSequenceTemplate: string;
  includedIncentiveVoucher: string;
  dispatchedEmailsCount: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_churn_warning_rules';

export const INITIAL_CHURN_WARNING_RULES: ChurnWarningRule[] = [
  {
    id: 'ch-rule-1',
    ruleTitle: '45-Day Inactivity Soft Re-engagement Warning Sequence',
    inactivityDaysTrigger: 45,
    emailSequenceTemplate: 'Dormant Account We Miss You Email',
    includedIncentiveVoucher: '15% Off Code (MISSYOU15)',
    dispatchedEmailsCount: 680,
    isActive: true,
  },
  {
    id: 'ch-rule-2',
    ruleTitle: '75-Day Critical Inactivity Win-Back Sequence',
    inactivityDaysTrigger: 75,
    emailSequenceTemplate: 'VIP $25 Gift Voucher Recovery Email',
    includedIncentiveVoucher: '$25 Gift Voucher (VIP25RECOVER)',
    dispatchedEmailsCount: 240,
    isActive: true,
  },
];

export class ChurnWarningEmailTriggerService {
  getAll(): ChurnWarningRule[] {
    return storageService.getItem<ChurnWarningRule[]>(STORAGE_KEY, INITIAL_CHURN_WARNING_RULES);
  }
}

export const churnWarningEmailTriggerService = new ChurnWarningEmailTriggerService();
