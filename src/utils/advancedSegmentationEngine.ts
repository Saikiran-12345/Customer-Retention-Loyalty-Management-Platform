/**
 * Multi-Condition Boolean Expression Customer Segmentation Engine
 */

import { Customer } from '../types';

export interface AdvancedSegmentationRule {
  id: string;
  ruleTitle: string;
  minSpend: number;
  maxChurnRisk: number;
  minPurchases: number;
  requiredTierList: string[];
  matchedCustomerCount: number;
}

export interface AdvancedSegmentationMatchResult {
  ruleId: string;
  ruleTitle: string;
  matchedCustomers: Customer[];
  matchedCount: number;
}

/**
 * Evaluates multi-attribute Boolean criteria filters against customer database
 */
export function evaluateAdvancedSegmentationRules(
  customers: Customer[],
  rules: AdvancedSegmentationRule[]
): AdvancedSegmentationMatchResult[] {
  return rules.map(r => {
    const matched = customers.filter(c => {
      const matchSpend = c.totalSpend >= r.minSpend;
      const matchRisk = c.churnRiskScore <= r.maxChurnRisk;
      const matchPurchases = c.totalPurchases >= r.minPurchases;
      const matchTier = r.requiredTierList.length === 0 || r.requiredTierList.includes(c.loyaltyTier || 'Bronze');

      return matchSpend && matchRisk && matchPurchases && matchTier;
    });

    return {
      ruleId: r.id,
      ruleTitle: r.ruleTitle,
      matchedCustomers: matched,
      matchedCount: matched.length,
    };
  });
}
