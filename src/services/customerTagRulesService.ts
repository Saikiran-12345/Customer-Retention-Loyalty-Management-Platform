/**
 * Automated Customer Tag Assignment Rule Service
 */

import { storageService } from './storageService';

export interface TagAssignmentRule {
  id: string;
  tagName: string;
  description: string;
  conditionType: 'min_spend' | 'min_orders' | 'loyalty_tier' | 'churn_risk' | 'csat_rating';
  conditionValue: string | number;
  badgeColor: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_tag_rules';

export const DEFAULT_TAG_RULES: TagAssignmentRule[] = [
  {
    id: 'tr-1',
    tagName: 'High Spender',
    description: 'Auto-applied to customers with cumulative spend exceeding $2,000',
    conditionType: 'min_spend',
    conditionValue: 2000,
    badgeColor: 'emerald',
    isActive: true,
  },
  {
    id: 'tr-2',
    tagName: 'Frequent Buyer',
    description: 'Auto-applied to customers with 5+ completed orders',
    conditionType: 'min_orders',
    conditionValue: 5,
    badgeColor: 'indigo',
    isActive: true,
  },
  {
    id: 'tr-3',
    tagName: 'Detractor Alert',
    description: 'Auto-applied to customers submitting CSAT rating of 2 or lower',
    conditionType: 'csat_rating',
    conditionValue: 2,
    badgeColor: 'rose',
    isActive: true,
  },
];

export class CustomerTagRulesService {
  getAll(): TagAssignmentRule[] {
    return storageService.getItem<TagAssignmentRule[]>(STORAGE_KEY, DEFAULT_TAG_RULES);
  }

  createRule(rule: Omit<TagAssignmentRule, 'id'>): TagAssignmentRule {
    const rules = this.getAll();
    const newRule: TagAssignmentRule = {
      ...rule,
      id: `tr-${Date.now()}`,
    };

    rules.unshift(newRule);
    storageService.setItem(STORAGE_KEY, rules);
    return newRule;
  }
}

export const customerTagRulesService = new CustomerTagRulesService();
