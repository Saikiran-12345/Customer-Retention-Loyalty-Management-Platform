/**
 * Support Ticket SLA Breach Evaluator Engine
 */

import { Customer } from '../types';
import { ServiceSlaRule } from '../services/customerServiceSlaRuleService';

export interface TicketSlaStatus {
  customerId: string;
  customerName: string;
  customerTier: string;
  maxFirstResponseSlaHours: number;
  maxResolutionSlaHours: number;
  isBreached: boolean;
  recommendedEscalation: string;
}

/**
 * Evaluates support ticket response SLA compliance based on customer tier rules
 */
export function evaluateTicketSlaCompliance(
  customer: Customer,
  openHours: number,
  rules: ServiceSlaRule[]
): TicketSlaStatus {
  const rule = rules.find(r => r.customerTierTarget === customer.loyaltyTier) || rules[rules.length - 1];

  const maxFirstResponseSlaHours = rule ? rule.firstResponseTimeSlaHours : 12;
  const maxResolutionSlaHours = rule ? rule.resolutionTimeSlaHours : 48;

  const isBreached = openHours > maxFirstResponseSlaHours;

  let recommendedEscalation = 'Within SLA response time bounds.';
  if (isBreached) {
    recommendedEscalation = `CRITICAL: SLA breach by ${openHours - maxFirstResponseSlaHours} hours! Escalate via ${rule?.escalationChannel || 'email'}.`;
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    customerTier: customer.loyaltyTier || 'Bronze',
    maxFirstResponseSlaHours,
    maxResolutionSlaHours,
    isBreached,
    recommendedEscalation,
  };
}
