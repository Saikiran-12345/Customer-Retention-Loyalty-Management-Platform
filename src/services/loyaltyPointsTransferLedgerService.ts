/**
 * Customer Peer-to-Peer (P2P) Points Transfer Ledger Service
 */

import { storageService } from './storageService';

export interface PointsTransferRecord {
  id: string;
  senderCustomerCode: string;
  senderName: string;
  recipientCustomerCode: string;
  recipientName: string;
  transferredPointsAmount: number;
  transferFeePoints: number;
  transferredAt: string;
}

const STORAGE_KEY = 'crm_points_transfer_ledger';

export const INITIAL_POINTS_TRANSFERS: PointsTransferRecord[] = [
  {
    id: 'xfer-101',
    senderCustomerCode: 'CUST-1001',
    senderName: 'Sarah Jenkins',
    recipientCustomerCode: 'CUST-1002',
    recipientName: 'Michael Chen',
    transferredPointsAmount: 500,
    transferFeePoints: 25,
    transferredAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'xfer-102',
    senderCustomerCode: 'CUST-1003',
    senderName: 'Elena Rostova',
    recipientCustomerCode: 'CUST-1004',
    recipientName: 'Marcus Vance',
    transferredPointsAmount: 1000,
    transferFeePoints: 50,
    transferredAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPointsTransferLedgerService {
  getAll(): PointsTransferRecord[] {
    return storageService.getItem<PointsTransferRecord[]>(STORAGE_KEY, INITIAL_POINTS_TRANSFERS);
  }
}

export const loyaltyPointsTransferLedgerService = new LoyaltyPointsTransferLedgerService();
