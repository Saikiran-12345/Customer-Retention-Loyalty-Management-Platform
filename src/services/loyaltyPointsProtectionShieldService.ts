/**
 * Customer Loyalty Points Expiration Protection Shield Service
 */

import { storageService } from './storageService';

export interface PointsProtectionShieldItem {
  id: string;
  customerCode: string;
  customerName: string;
  expiringPointsBalance: number;
  expirationDaysRemaining: number;
  shieldStatus: 'protected_by_active_order' | 'warning_email_sent' | 'auto_extended';
  protectedUntilDate: string;
}

const STORAGE_KEY = 'crm_points_protection_shields';

export const INITIAL_PROTECTION_SHIELDS: PointsProtectionShieldItem[] = [
  {
    id: 'shld-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    expiringPointsBalance: 450,
    expirationDaysRemaining: 5,
    shieldStatus: 'protected_by_active_order',
    protectedUntilDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'shld-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    expiringPointsBalance: 1200,
    expirationDaysRemaining: 12,
    shieldStatus: 'auto_extended',
    protectedUntilDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
];

export class LoyaltyPointsProtectionShieldService {
  getAll(): PointsProtectionShieldItem[] {
    return storageService.getItem<PointsProtectionShieldItem[]>(STORAGE_KEY, INITIAL_PROTECTION_SHIELDS);
  }
}

export const loyaltyPointsProtectionShieldService = new LoyaltyPointsProtectionShieldService();
