/**
 * Member Loyalty Points Expiration Protection Grace Service
 */

import { storageService } from './storageService';

export interface PointsRiskProtectionRecord {
  id: string;
  customerCode: string;
  customerName: string;
  expiringPointsBalance: number;
  daysToExpiration: number;
  protectionGraceStatus: 'extended_90_days' | 'email_warned' | 'pending';
}

const STORAGE_KEY = 'crm_points_risk_protection_records';

export const INITIAL_POINTS_RISK_RECORDS: PointsRiskProtectionRecord[] = [
  {
    id: 'pts-rsk-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    expiringPointsBalance: 450,
    daysToExpiration: 5,
    protectionGraceStatus: 'extended_90_days',
  },
  {
    id: 'pts-rsk-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    expiringPointsBalance: 1200,
    daysToExpiration: 12,
    protectionGraceStatus: 'extended_90_days',
  },
];

export class LoyaltyPointsExpiryRiskProtectionService {
  getAll(): PointsRiskProtectionRecord[] {
    return storageService.getItem<PointsRiskProtectionRecord[]>(STORAGE_KEY, INITIAL_POINTS_RISK_RECORDS);
  }
}

export const loyaltyPointsExpiryRiskProtectionService = new LoyaltyPointsExpiryRiskProtectionService();
