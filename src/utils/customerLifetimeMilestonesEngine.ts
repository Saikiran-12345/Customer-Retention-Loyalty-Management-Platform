/**
 * Customer Anniversary & Spend Milestone Calculator Engine
 */

import { Customer } from '../types';

export interface CustomerMilestoneItem {
  id: string;
  type: 'anniversary' | 'spend_threshold' | 'order_milestone' | 'tier_achievement';
  title: string;
  description: string;
  badgeColor: string;
  achievedDate: string;
}

/**
 * Calculates lifetime milestone achievements for a customer profile
 */
export function calculateCustomerMilestones(customer: Customer): CustomerMilestoneItem[] {
  const milestones: CustomerMilestoneItem[] = [];

  const regYear = new Date(customer.registrationDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const yearsMember = Math.max(1, currentYear - regYear);

  milestones.push({
    id: 'm-anniversary',
    type: 'anniversary',
    title: `${yearsMember} Year Loyalty Member`,
    description: `Joined platform in ${regYear}. Lifetime account age: ${yearsMember} years.`,
    badgeColor: 'indigo',
    achievedDate: customer.registrationDate,
  });

  if (customer.totalSpend >= 5000) {
    milestones.push({
      id: 'm-spend-5k',
      type: 'spend_threshold',
      title: '$5,000 High Spend Milestone',
      description: 'Passed $5,000 cumulative lifetime purchase spend threshold.',
      badgeColor: 'amber',
      achievedDate: customer.lastPurchaseDate || customer.registrationDate,
    });
  } else if (customer.totalSpend >= 1000) {
    milestones.push({
      id: 'm-spend-1k',
      type: 'spend_threshold',
      title: '$1,000 Spend Milestone',
      description: 'Passed $1,000 cumulative lifetime spend milestone.',
      badgeColor: 'emerald',
      achievedDate: customer.lastPurchaseDate || customer.registrationDate,
    });
  }

  if (customer.totalPurchases >= 10) {
    milestones.push({
      id: 'm-orders-10',
      type: 'order_milestone',
      title: '10+ Orders Frequent Buyer',
      description: `Completed ${customer.totalPurchases} lifetime order purchases.`,
      badgeColor: 'sky',
      achievedDate: customer.lastPurchaseDate || customer.registrationDate,
    });
  }

  return milestones;
}
