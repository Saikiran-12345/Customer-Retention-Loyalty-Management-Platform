/**
 * Dynamic Customer Segment Rule Configuration Service
 */

import { storageService } from './storageService';
import { CustomerSegmentType } from '../types';

export interface DynamicSegmentRule {
  id: string;
  name: string;
  targetSegment: CustomerSegmentType;
  description: string;
  minSpend?: number;
  maxSpend?: number;
  minOrders?: number;
  maxOrders?: number;
  minPoints?: number;
  minChurnRisk?: number;
  maxInactivityDays?: number;
  requiredTier?: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_dynamic_segment_rules';

export const DEFAULT_DYNAMIC_RULES: DynamicSegmentRule[] = [
  {
    id: 'rule-vip-1',
    name: 'High Lifetime Value VIPs',
    targetSegment: 'vip',
    description: 'Customers with cumulative spend over $2,500 and 5+ orders.',
    minSpend: 2500,
    minOrders: 5,
    isActive: true,
  },
  {
    id: 'rule-loyal-1',
    name: 'Frequent Repeat Buyers',
    targetSegment: 'loyal',
    description: 'Customers with 3+ orders and active within last 60 days.',
    minOrders: 3,
    maxInactivityDays: 60,
    isActive: true,
  },
  {
    id: 'rule-risk-1',
    name: 'High Churn Risk Accounts',
    targetSegment: 'at_risk',
    description: 'Customers with churn risk score of 60+ and 45+ inactive days.',
    minChurnRisk: 60,
    maxInactivityDays: 180,
    isActive: true,
  },
];

export class CustomerSegmentRuleService {
  getAll(): DynamicSegmentRule[] {
    return storageService.getItem<DynamicSegmentRule[]>(STORAGE_KEY, DEFAULT_DYNAMIC_RULES);
  }

  createRule(data: Omit<DynamicSegmentRule, 'id'>): DynamicSegmentRule {
    const rules = this.getAll();
    const newRule: DynamicSegmentRule = {
      ...data,
      id: `rule-${Date.now()}`,
    };

    rules.unshift(newRule);
    storageService.setItem(STORAGE_KEY, rules);
    return newRule;
  }
}

export const customerSegmentRuleService = new CustomerSegmentRuleService();
