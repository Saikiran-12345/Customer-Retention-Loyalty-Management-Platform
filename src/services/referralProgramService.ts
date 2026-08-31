/**
 * Customer Referral Program Management Service
 */

import { storageService } from './storageService';
import { loyaltyService } from './loyaltyService';

export interface ReferralRecord {
  id: string;
  referrerCustomerId: string;
  referrerName: string;
  referredCustomerEmail: string;
  referralCode: string;
  status: 'pending' | 'completed' | 'rewarded';
  pointsAwarded: number;
  createdAt: string;
  completedAt?: string | null;
}

const STORAGE_KEY = 'crm_referrals';

export class ReferralProgramService {
  getAll(): ReferralRecord[] {
    return storageService.getItem<ReferralRecord[]>(STORAGE_KEY, [
      {
        id: 'ref-1',
        referrerCustomerId: 'cust-101',
        referrerName: 'Alex Morgan',
        referredCustomerEmail: 'friend.alex@example.com',
        referralCode: 'REF-ALEX101',
        status: 'rewarded',
        pointsAwarded: 500,
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'ref-2',
        referrerCustomerId: 'cust-102',
        referrerName: 'Samantha Reed',
        referredCustomerEmail: 'sam.friend@example.com',
        referralCode: 'REF-SAM102',
        status: 'pending',
        pointsAwarded: 500,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]);
  }

  createReferral(referrerCustomerId: string, referrerName: string, referredCustomerEmail: string): ReferralRecord {
    const referrals = this.getAll();
    const referralCode = `REF-${referrerName.toUpperCase().slice(0, 3)}${Math.floor(100 + Math.random() * 900)}`;

    const newReferral: ReferralRecord = {
      id: `ref-${Date.now()}`,
      referrerCustomerId,
      referrerName,
      referredCustomerEmail,
      referralCode,
      status: 'pending',
      pointsAwarded: 500,
      createdAt: new Date().toISOString(),
    };

    referrals.unshift(newReferral);
    storageService.setItem(STORAGE_KEY, referrals);
    return newReferral;
  }

  completeReferral(id: string): ReferralRecord | null {
    const referrals = this.getAll();
    const index = referrals.findIndex(r => r.id === id);
    if (index === -1) return null;

    const record = referrals[index];
    record.status = 'rewarded';
    record.completedAt = new Date().toISOString();

    // Award referral bonus points to referrer
    loyaltyService.addPointsTransaction(
      record.referrerCustomerId,
      record.pointsAwarded,
      'referral_bonus',
      `Referral bonus awarded for inviting ${record.referredCustomerEmail}`
    );

    referrals[index] = record;
    storageService.setItem(STORAGE_KEY, referrals);
    return record;
  }
}

export const referralProgramService = new ReferralProgramService();
