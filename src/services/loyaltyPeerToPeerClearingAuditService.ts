/**
 * Loyalty Points Peer-to-Peer Transfer Clearing Audit Service
 */

import { storageService } from './storageService';

export interface P2pClearingAuditItem {
  id: string;
  transferTransactionId: string;
  senderCustomerName: string;
  recipientCustomerName: string;
  transferredPointsAmount: number;
  serviceFeeUsd: number;
  clearingStatus: 'cleared' | 'fraud_hold';
  timestamp: string;
}

const STORAGE_KEY = 'crm_p2p_clearing_audits';

export const INITIAL_P2P_CLEARING_AUDITS: P2pClearingAuditItem[] = [
  {
    id: 'p2p-clr-1',
    transferTransactionId: 'TX-P2P-99182',
    senderCustomerName: 'Sarah Jenkins',
    recipientCustomerName: 'Michael Chen',
    transferredPointsAmount: 1500,
    serviceFeeUsd: 7.5,
    clearingStatus: 'cleared',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'p2p-clr-2',
    transferTransactionId: 'TX-P2P-88172',
    senderCustomerName: 'Marcus Vance',
    recipientCustomerName: 'Elena Rostova',
    transferredPointsAmount: 3000,
    serviceFeeUsd: 15.0,
    clearingStatus: 'cleared',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPeerToPeerClearingAuditService {
  getAll(): P2pClearingAuditItem[] {
    return storageService.getItem<P2pClearingAuditItem[]>(STORAGE_KEY, INITIAL_P2P_CLEARING_AUDITS);
  }
}

export const loyaltyPeerToPeerClearingAuditService = new LoyaltyPeerToPeerClearingAuditService();
