/**
 * Customer Anniversary Milestone Evaluator Engine
 */

import { Customer } from '../types';
import { AnniversaryMilestoneRule } from '../services/milestoneAnniversaryService';
import { calculateDaysBetween } from './retentionEngine';

export interface CustomerAnniversaryStatus {
  customerId: string;
  customerName: string;
  membershipDays: number;
  membershipYears: number;
  isAnniversaryMonth: boolean;
  recommendedGift: string;
}

/**
 * Evaluates customer sign-up tenure to trigger anniversary rewards
 */
export function evaluateCustomerAnniversaries(
  customers: Customer[],
  rules: AnniversaryMilestoneRule[]
): CustomerAnniversaryStatus[] {
  return customers.map(c => {
    const membershipDays = calculateDaysBetween(c.lastPurchaseDate) + 365;
    const membershipYears = Math.floor(membershipDays / 365);
    const isAnniversaryMonth = (membershipDays % 365) <= 30;

    const matchedRule = rules.find(r => r.milestoneYears === membershipYears) || rules[0];
    const recommendedGift = matchedRule ? matchedRule.messageTemplate : 'Standard Anniversary Email';

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      membershipDays,
      membershipYears,
      isAnniversaryMonth,
      recommendedGift,
    };
  });
}
