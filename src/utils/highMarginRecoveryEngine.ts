/**
 * High-Margin Customer Churn Mitigation Decision Engine
 */

import { HighMarginAccount } from '../services/customerHighMarginRecoveryService';

export interface HighMarginPlaybookRecommendation {
  accountId: string;
  customerName: string;
  marginAtRisk: number;
  recommendedIncentive: string;
}

/**
 * Calculates priority intervention playbooks for top-margin accounts facing churn
 */
export function generateHighMarginRecoveryPlaybooks(accounts: HighMarginAccount[]): HighMarginPlaybookRecommendation[] {
  return accounts.map(acc => {
    let recommendedIncentive = 'Dispatch $50 VIP Executive Thank You Gift Voucher.';
    if (acc.lifetimeGrossMarginValue > 2000) {
      recommendedIncentive = 'Schedule direct 1-on-1 account review call with VP of CS + 2,500 bonus points.';
    }

    return {
      accountId: acc.id,
      customerName: acc.customerName,
      marginAtRisk: acc.lifetimeGrossMarginValue,
      recommendedIncentive,
    };
  });
}
