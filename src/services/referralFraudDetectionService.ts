/**
 * Referral Self-Referral & Fraud Detection Audit Service
 */

import { storageService } from './storageService';

export interface ReferralFraudAuditRecord {
  id: string;
  referrerCode: string;
  referrerName: string;
  refereeEmail: string;
  fraudFlagReason: 'same_ip_address' | 'same_credit_card' | 'disposable_email_domain' | 'velocity_spike';
  riskScore: number; // e.g. 85 / 100
  payoutHoldStatus: 'on_hold' | 'cleared' | 'blacklisted';
  detectedAt: string;
}

const STORAGE_KEY = 'crm_referral_fraud_audits';

export const INITIAL_FRAUD_AUDITS: ReferralFraudAuditRecord[] = [
  {
    id: 'frd-101',
    referrerCode: 'SARAH2026',
    referrerName: 'Sarah Jenkins',
    refereeEmail: 'sarah.j.test12@tempmail.org',
    fraudFlagReason: 'disposable_email_domain',
    riskScore: 88,
    payoutHoldStatus: 'on_hold',
    detectedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'frd-102',
    referrerCode: 'MIKE2026',
    referrerName: 'Michael Chen',
    refereeEmail: 'mchen_alt@gmail.com',
    fraudFlagReason: 'same_ip_address',
    riskScore: 72,
    payoutHoldStatus: 'on_hold',
    detectedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class ReferralFraudDetectionService {
  getAll(): ReferralFraudAuditRecord[] {
    return storageService.getItem<ReferralFraudAuditRecord[]>(STORAGE_KEY, INITIAL_FRAUD_AUDITS);
  }

  resolveAudit(id: string, newStatus: ReferralFraudAuditRecord['payoutHoldStatus']): ReferralFraudAuditRecord | null {
    const list = this.getAll();
    const item = list.find(f => f.id === id);
    if (!item) return null;

    item.payoutHoldStatus = newStatus;
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const referralFraudDetectionService = new ReferralFraudDetectionService();
