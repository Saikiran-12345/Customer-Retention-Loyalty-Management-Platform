/**
 * Retention Churn Risk Score Decile Router Service
 */

import { storageService } from './storageService';

export interface RetentionDecileItem {
  id: string;
  decileBand: string;
  customerCount: number;
  ltvAtRiskUsd: number;
  recommendedPlaybook: string;
}

const STORAGE_KEY = 'crm_retention_decile_items';

export const INITIAL_RETENTION_DECILE_ITEMS: RetentionDecileItem[] = [
  {
    id: 'ret-dec-1',
    decileBand: 'Decile 1 (Top 10% Risk)',
    customerCount: 38,
    ltvAtRiskUsd: 45000.0,
    recommendedPlaybook: 'VIP Executive Outreach & $50 Gift Card',
  },
  {
    id: 'ret-dec-2',
    decileBand: 'Decile 2 (80 - 89 Risk)',
    customerCount: 72,
    ltvAtRiskUsd: 68000.0,
    recommendedPlaybook: 'Automated 20% Off Win-Back Coupon Sequence',
  },
];

export class RetentionRiskScoreSegmentDecileService {
  getAll(): RetentionDecileItem[] {
    return storageService.getItem<RetentionDecileItem[]>(STORAGE_KEY, INITIAL_RETENTION_DECILE_ITEMS);
  }
}

export const retentionRiskScoreSegmentDecileService = new RetentionRiskScoreSegmentDecileService();
