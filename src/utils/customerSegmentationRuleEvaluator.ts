/**
 * Dynamic Segment Criteria Expression Evaluator Engine
 */

import { Customer } from '../types';
import { DynamicSegmentRule } from '../services/customerSegmentRuleService';
import { calculateDaysBetween } from './retentionEngine';

export interface RuleEvaluationResult {
  ruleId: string;
  ruleName: string;
  matchedCustomersCount: number;
  matchedCustomerIds: string[];
}

/**
 * Evaluates a set of dynamic segment rules against a customer list
 */
export function evaluateDynamicSegmentRules(
  customers: Customer[],
  rules: DynamicSegmentRule[]
): RuleEvaluationResult[] {
  return rules.map(rule => {
    const matched = customers.filter(c => {
      const daysInactive = calculateDaysBetween(c.lastPurchaseDate);

      if (rule.minSpend !== undefined && c.totalSpend < rule.minSpend) return false;
      if (rule.maxSpend !== undefined && c.totalSpend > rule.maxSpend) return false;
      if (rule.minOrders !== undefined && c.totalPurchases < rule.minOrders) return false;
      if (rule.maxOrders !== undefined && c.totalPurchases > rule.maxOrders) return false;
      if (rule.minPoints !== undefined && c.loyaltyPoints < rule.minPoints) return false;
      if (rule.minChurnRisk !== undefined && c.churnRiskScore < rule.minChurnRisk) return false;
      if (rule.maxInactivityDays !== undefined && daysInactive > rule.maxInactivityDays) return false;
      if (rule.requiredTier && c.loyaltyTier !== rule.requiredTier) return false;

      return true;
    });

    return {
      ruleId: rule.id,
      ruleName: rule.name,
      matchedCustomersCount: matched.length,
      matchedCustomerIds: matched.map(c => c.id),
    };
  });
}
