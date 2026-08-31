/**
 * Peer-to-Peer Points Transfer Security & Fraud Audit Ledger Service
 */

import { storageService } from './storageService';

export interface PointsSecurityLedgerRecord {
  id: string;
  transferRefId: string;
  senderCustomerCode: string;
  senderCustomerName: string;
  recipientCustomerName: string;
  transferredPoints: number;
  fraudRiskScore: number; // 0 - 100
  securityVerificationStatus: 'cleared_valid' | 'flagged_for_review';
}

const STORAGE_KEY = 'crm_points_security_ledger_records';

export const INITIAL_POINTS_SECURITY_RECORDS: PointsSecurityLedgerRecord[] = [
  {
    id: 'pts-sec-1',
    transferRefId: 'P2P-SEC-991',
    senderCustomerCode: 'CUST-1001',
    senderCustomerName: 'Sarah Jenkins',
    recipientCustomerName: 'Michael Chen',
    transferredPoints: 1500,
    fraudRiskScore: 12,
    securityVerificationStatus: 'cleared_valid',
  },
  {
    id: 'pts-sec-2',
    transferRefId: 'P2P-SEC-992',
    senderCustomerCode: 'CUST-1004',
    senderCustomerName: 'Marcus Vance',
    recipientCustomerName: 'Elena Rostova',
    transferredPoints: 3000,
    fraudRiskScore: 18,
    securityVerificationStatus: 'cleared_valid',
  },
];

export class LoyaltyPointsTransferSecurityLedgerService {
  getAll(): PointsSecurityLedgerRecord[] {
    return storageService.getItem<PointsSecurityLedgerRecord[]>(STORAGE_KEY, INITIAL_POINTS_SECURITY_RECORDS);
  }
}

export const loyaltyPointsTransferSecurityLedgerService = new LoyaltyPointsTransferSecurityLedgerService();
