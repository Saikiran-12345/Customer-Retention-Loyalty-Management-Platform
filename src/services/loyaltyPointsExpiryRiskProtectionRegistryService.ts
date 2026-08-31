/**
 * Points Expiration Protection Shield Registry Service
 */

import { storageService } from './storageService';

export interface PointsProtectionRegistryRecord {
  id: string;
  customerCode: string;
  customerName: string;
  expiringPointsBalance: number;
  expirationDaysRemaining: number;
  shieldStatus: 'protected_by_active_order' | 'warning_email_sent' | 'auto_extended';
  protectedUntilDate: string;
}

const STORAGE_KEY = 'crm_points_protection_registry_records';

export const INITIAL_POINTS_PROTECTION_REGISTRY_RECORDS: PointsProtectionRegistryRecord[] = [
  {
    id: 'shld-reg-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    expiringPointsBalance: 450,
    expirationDaysRemaining: 5,
    shieldStatus: 'protected_by_active_order',
    protectedUntilDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'shld-reg-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    expiringPointsBalance: 1200,
    expirationDaysRemaining: 12,
    shieldStatus: 'auto_extended',
    protectedUntilDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
];

export class LoyaltyPointsExpiryRiskProtectionRegistryService {
  getAll(): PointsProtectionRegistryRecord[] {
    return storageService.getItem<PointsProtectionRegistryRecord[]>(STORAGE_KEY, INITIAL_POINTS_PROTECTION_REGISTRY_RECORDS);
  }
}

export const loyaltyPointsExpiryRiskProtectionRegistryService = new LoyaltyPointsExpiryRiskProtectionRegistryService();
