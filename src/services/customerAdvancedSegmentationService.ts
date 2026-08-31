/**
 * Advanced Multi-Condition Customer Segmentation Service
 */

import { storageService } from './storageService';
import { evaluateAdvancedSegmentationRules, AdvancedSegmentationRule, AdvancedSegmentationMatchResult } from '../utils/advancedSegmentationEngine';
import { customerService } from './customerService';

const STORAGE_KEY = 'crm_advanced_segment_rules';

export const INITIAL_SEGMENTATION_RULES: AdvancedSegmentationRule[] = [
  {
    id: 'adv-seg-1',
    ruleTitle: 'High Spend & Low Churn VIPs ($1,000+ Spend, <40 Risk)',
    minSpend: 1000,
    maxChurnRisk: 40,
    minPurchases: 3,
    requiredTierList: ['Gold', 'Platinum', 'Diamond'],
    matchedCustomerCount: 0,
  },
  {
    id: 'adv-seg-2',
    ruleTitle: 'High Churn At-Risk Members (>60 Risk, <$500 Spend)',
    minSpend: 0,
    maxChurnRisk: 100,
    minPurchases: 1,
    requiredTierList: ['Bronze', 'Silver'],
    matchedCustomerCount: 0,
  },
];

export class CustomerAdvancedSegmentationService {
  getRules(): AdvancedSegmentationRule[] {
    return storageService.getItem<AdvancedSegmentationRule[]>(STORAGE_KEY, INITIAL_SEGMENTATION_RULES);
  }

  createRule(rule: Omit<AdvancedSegmentationRule, 'id' | 'matchedCustomerCount'>): AdvancedSegmentationRule {
    const list = this.getRules();
    const item: AdvancedSegmentationRule = {
      ...rule,
      id: `adv-seg-${Date.now()}`,
      matchedCustomerCount: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }

  evaluateAll(): AdvancedSegmentationMatchResult[] {
    const customers = customerService.getAll();
    const rules = this.getRules();
    return evaluateAdvancedSegmentationRules(customers, rules);
  }
}

export const customerAdvancedSegmentationService = new CustomerAdvancedSegmentationService();
