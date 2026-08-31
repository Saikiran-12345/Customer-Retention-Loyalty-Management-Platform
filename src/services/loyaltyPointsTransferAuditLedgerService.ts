/**
 * Customer Points Transfer Verification & Security Audit Ledger Service
 */

import { storageService } from './storageService';

export interface TransferAuditLogRecord {
  id: string;
  transferTransactionRef: string;
  senderCustomerCode: string;
  recipientCustomerCode: string;
  pointsTransferredCount: number;
  fraudFlagState: 'cleared' | 'flagged_high_velocity' | 'same_household_ip';
  verifiedAt: string;
}

const STORAGE_KEY = 'crm_transfer_audit_logs';

export const INITIAL_TRANSFER_AUDIT_LOGS: TransferAuditLogRecord[] = [
  {
    id: 'x-aud-1',
    transferTransactionRef: 'xfer_991823719',
    senderCustomerCode: 'CUST-1001',
    recipientCustomerCode: 'CUST-1002',
    pointsTransferredCount: 500,
    fraudFlagState: 'cleared',
    verifiedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'x-aud-2',
    transferTransactionRef: 'xfer_881723182',
    senderCustomerCode: 'CUST-1003',
    recipientCustomerCode: 'CUST-1004',
    pointsTransferredCount: 1000,
    fraudFlagState: 'cleared',
    verifiedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyPointsTransferAuditLedgerService {
  getAll(): TransferAuditLogRecord[] {
    return storageService.getItem<TransferAuditLogRecord[]>(STORAGE_KEY, INITIAL_TRANSFER_AUDIT_LOGS);
  }
}

export const loyaltyPointsTransferAuditLedgerService = new LoyaltyPointsTransferAuditLedgerService();
