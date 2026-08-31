/**
 * Workflow Automation Expression Evaluator Engine
 */

import { WorkflowRule } from '../services/workflowAutomationService';
import { Customer } from '../types';

export interface WorkflowExecutionResult {
  ruleId: string;
  ruleName: string;
  triggeredCount: number;
  affectedCustomerIds: string[];
}

/**
 * Evaluates workflow rules against customer state changes
 */
export function evaluateWorkflowRules(
  customers: Customer[],
  rules: WorkflowRule[]
): WorkflowExecutionResult[] {
  return rules.map(rule => {
    if (!rule.isActive) {
      return { ruleId: rule.id, ruleName: rule.name, triggeredCount: 0, affectedCustomerIds: [] };
    }

    const affected = customers.filter(c => {
      switch (rule.triggerEvent) {
        case 'churn_risk_high':
          return c.churnRiskScore >= 60;
        case 'tier_upgraded':
          return c.loyaltyTier === 'Gold' || c.loyaltyTier === 'Platinum' || c.loyaltyTier === 'Diamond';
        case 'nps_detractor':
          return c.satisfactionRating !== undefined && c.satisfactionRating <= 2;
        case 'points_expiring':
          return c.loyaltyPoints >= 500;
        case 'first_order_completed':
          return c.totalPurchases === 1;
        default:
          return false;
      }
    });

    return {
      ruleId: rule.id,
      ruleName: rule.name,
      triggeredCount: affected.length,
      affectedCustomerIds: affected.map(c => c.id),
    };
  });
}
