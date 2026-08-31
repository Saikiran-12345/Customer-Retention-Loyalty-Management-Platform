/**
 * Campaign Split Test Winner Promotion & Decision Service
 */

import { storageService } from './storageService';

export interface AbTestDecisionItem {
  id: string;
  experimentTitle: string;
  variantA: string;
  variantB: string;
  winnerVariant: 'Variant A' | 'Variant B';
  confidenceScorePct: number;
  autoPromotedStatus: 'promoted_to_100pct' | 'pending_manual_review';
  evaluatedAt: string;
}

const STORAGE_KEY = 'crm_ab_decisions';

export const INITIAL_AB_DECISIONS: AbTestDecisionItem[] = [
  {
    id: 'dec-1',
    experimentTitle: 'VIP Welcome Series Subject Line Split',
    variantA: 'Welcome to VIP Club!',
    variantB: 'Your VIP 500 Bonus Points are Ready!',
    winnerVariant: 'Variant B',
    confidenceScorePct: 99.4,
    autoPromotedStatus: 'promoted_to_100pct',
    evaluatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class AbTestSplitDecisionService {
  getAll(): AbTestDecisionItem[] {
    return storageService.getItem<AbTestDecisionItem[]>(STORAGE_KEY, INITIAL_AB_DECISIONS);
  }
}

export const abTestSplitDecisionService = new AbTestSplitDecisionService();
