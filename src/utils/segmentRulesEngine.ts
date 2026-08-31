/**
 * Dynamic Segment Rule Evaluation Engine
 */

import { Customer, CustomerSegmentType } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface SegmentRule {
  id: string;
  name: string;
  targetSegment: CustomerSegmentType;
  minSpend?: number;
  maxSpend?: number;
  minPurchases?: number;
  maxPurchases?: number;
  maxInactivityDays?: number;
  minInactivityDays?: number;
  minChurnRisk?: number;
}

export function evaluateCustomerSegmentRule(customer: Customer, rule: SegmentRule): boolean {
  const daysSincePurchase = calculateDaysBetween(customer.lastPurchaseDate);

  if (rule.minSpend !== undefined && customer.totalSpend < rule.minSpend) return false;
  if (rule.maxSpend !== undefined && customer.totalSpend > rule.maxSpend) return false;

  if (rule.minPurchases !== undefined && customer.totalPurchases < rule.minPurchases) return false;
  if (rule.maxPurchases !== undefined && customer.totalPurchases > rule.maxPurchases) return false;

  if (rule.minInactivityDays !== undefined && daysSincePurchase < rule.minInactivityDays) return false;
  if (rule.maxInactivityDays !== undefined && daysSincePurchase > rule.maxInactivityDays) return false;

  if (rule.minChurnRisk !== undefined && customer.churnRiskScore < rule.minChurnRisk) return false;

  return true;
}
