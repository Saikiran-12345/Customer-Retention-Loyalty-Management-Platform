/**
 * Customer Referral Affiliate Commission & Bonus Ledger Service
 */

import { storageService } from './storageService';

export interface ReferralLedgerEntry {
  id: string;
  referrerName: string;
  refereeName: string;
  referralCode: string;
  commissionType: 'points' | 'cash_credit' | 'gift_voucher';
  commissionAmount: number;
  payoutStatus: 'pending_verification' | 'approved' | 'paid_out';
  createdAt: string;
}

const STORAGE_KEY = 'crm_referral_ledger';

export const INITIAL_REFERRAL_LEDGER: ReferralLedgerEntry[] = [
  {
    id: 'ref-led-1',
    referrerName: 'Sarah Jenkins',
    refereeName: 'Alex Morgan',
    referralCode: 'SARAH2026',
    commissionType: 'points',
    commissionAmount: 500,
    payoutStatus: 'paid_out',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ref-led-2',
    referrerName: 'Michael Chen',
    refereeName: 'Jessica Alba',
    referralCode: 'MIKE2026',
    commissionType: 'cash_credit',
    commissionAmount: 25,
    payoutStatus: 'approved',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class ReferralAffiliateLedgerService {
  getAll(): ReferralLedgerEntry[] {
    return storageService.getItem<ReferralLedgerEntry[]>(STORAGE_KEY, INITIAL_REFERRAL_LEDGER);
  }

  logReferral(entry: Omit<ReferralLedgerEntry, 'id' | 'createdAt'>): ReferralLedgerEntry {
    const list = this.getAll();
    const item: ReferralLedgerEntry = {
      ...entry,
      id: `ref-led-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const referralAffiliateLedgerService = new ReferralAffiliateLedgerService();
