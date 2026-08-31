/**
 * Customer Retention 360 Health Score Analytics Service
 */

import { storageService } from './storageService';

export interface Retention360Metric {
  id: string;
  customerSegment: string;
  retentionHealthScore: number; // 0 - 100
  repeatPurchaseRatePct: number;
  averageCustomerLifespanMonths: number;
  churnRatePct: number;
}

const STORAGE_KEY = 'crm_retention_360_metrics';

export const INITIAL_RETENTION_360_METRICS: Retention360Metric[] = [
  {
    id: 'ret-360-1',
    customerSegment: 'VIP Diamond & Platinum Cohort',
    retentionHealthScore: 94,
    repeatPurchaseRatePct: 88.5,
    averageCustomerLifespanMonths: 36,
    churnRatePct: 3.2,
  },
  {
    id: 'ret-360-2',
    customerSegment: 'Gold & Silver Tier Members',
    retentionHealthScore: 82,
    repeatPurchaseRatePct: 68.0,
    averageCustomerLifespanMonths: 24,
    churnRatePct: 8.5,
  },
];

export class CustomerRetention360AnalyticsService {
  getAll(): Retention360Metric[] {
    return storageService.getItem<Retention360Metric[]>(STORAGE_KEY, INITIAL_RETENTION_360_METRICS);
  }
}

export const customerRetention360AnalyticsService = new CustomerRetention360AnalyticsService();
