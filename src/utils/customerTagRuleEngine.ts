/**
 * Customer Auto-Tagging Expression Engine
 */

import { Customer } from '../types';
import { TagAssignmentRule } from '../services/customerTagRulesService';

export interface TagEvaluationResult {
  ruleId: string;
  tagName: string;
  applicableCustomerIds: string[];
}

/**
 * Evaluates auto-tagging rules against all customers and returns matching IDs
 */
export function evaluateAutoTaggingRules(
  customers: Customer[],
  rules: TagAssignmentRule[]
): TagEvaluationResult[] {
  return rules.map(rule => {
    const applicable = customers.filter(c => {
      if (!rule.isActive) return false;

      switch (rule.conditionType) {
        case 'min_spend':
          return c.totalSpend >= Number(rule.conditionValue);
        case 'min_orders':
          return c.totalPurchases >= Number(rule.conditionValue);
        case 'loyalty_tier':
          return c.loyaltyTier === String(rule.conditionValue);
        case 'churn_risk':
          return c.churnRiskScore >= Number(rule.conditionValue);
        case 'csat_rating':
          return c.satisfactionRating !== undefined && c.satisfactionRating <= Number(rule.conditionValue);
        default:
          return false;
      }
    });

    return {
      ruleId: rule.id,
      tagName: rule.tagName,
      applicableCustomerIds: applicable.map(c => c.id),
    };
  });
}
