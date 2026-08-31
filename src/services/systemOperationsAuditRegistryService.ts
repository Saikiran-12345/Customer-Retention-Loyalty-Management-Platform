/**
 * Enterprise System Operations & Admin Actions Audit Service
 */

import { storageService } from './storageService';

export interface OperationsAuditRecord {
  id: string;
  adminUserName: string;
  actionCategory: 'user_role_change' | 'feature_flag_toggle' | 'campaign_launched' | 'voucher_generated';
  targetResource: string;
  ipAddress: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_operations_audit_records';

export const INITIAL_OPERATIONS_AUDITS: OperationsAuditRecord[] = [
  {
    id: 'op-aud-1',
    adminUserName: 'Saikiran (Super Admin)',
    actionCategory: 'feature_flag_toggle',
    targetResource: 'Flag: Enable Double Points Engine',
    ipAddress: '192.168.1.45',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'op-aud-2',
    adminUserName: 'Alex Morgan (Manager)',
    actionCategory: 'voucher_generated',
    targetResource: 'Voucher RECOVER20-9912 ($20 Off)',
    ipAddress: '10.0.0.14',
    timestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
  },
];

export class SystemOperationsAuditRegistryService {
  getAll(): OperationsAuditRecord[] {
    return storageService.getItem<OperationsAuditRecord[]>(STORAGE_KEY, INITIAL_OPERATIONS_AUDITS);
  }
}

export const systemOperationsAuditRegistryService = new SystemOperationsAuditRegistryService();
