/**
 * Peer-to-Peer Points Transfer Financial Settlement Ledger Service
 */

import { storageService } from './storageService';

export interface PointsSettlementItem {
  id: string;
  settlementBatchId: string;
  totalTransferredPoints: number;
  totalServiceFeeRevenueUsd: number;
  settlementStatus: 'settled' | 'pending_clearing';
  settledAt: string;
}

const STORAGE_KEY = 'crm_points_settlements';

export const INITIAL_POINTS_SETTLEMENTS: PointsSettlementItem[] = [
  {
    id: 'stl-1',
    settlementBatchId: 'BATCH-2026-08A',
    totalTransferredPoints: 45000,
    totalServiceFeeRevenueUsd: 225.0,
    settlementStatus: 'settled',
    settledAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'stl-2',
    settlementBatchId: 'BATCH-2026-08B',
    totalTransferredPoints: 62000,
    totalServiceFeeRevenueUsd: 310.0,
    settlementStatus: 'settled',
    settledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPointsTransferSettlementService {
  getAll(): PointsSettlementItem[] {
    return storageService.getItem<PointsSettlementItem[]>(STORAGE_KEY, INITIAL_POINTS_SETTLEMENTS);
  }
}

export const loyaltyPointsTransferSettlementService = new LoyaltyPointsTransferSettlementService();
