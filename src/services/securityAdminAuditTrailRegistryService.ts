/**
 * Enterprise Admin Operations Security Audit Trail Registry Service
 */

import { storageService } from './storageService';

export interface AdminAuditTrailRecord {
  id: string;
  adminUserName: string;
  actionCategory: string;
  targetResource: string;
  ipAddress: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_admin_audit_trail_records';

export const INITIAL_ADMIN_AUDIT_TRAIL_RECORDS: AdminAuditTrailRecord[] = [
  {
    id: 'adm-tr-1',
    adminUserName: 'Saikiran (Super Admin)',
    actionCategory: 'SECURITY_TOKEN_GENERATE',
    targetResource: 'Klaviyo Production API Access Token',
    ipAddress: '192.168.1.45',
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
  },
  {
    id: 'adm-tr-2',
    adminUserName: 'Alex Morgan (Manager)',
    actionCategory: 'VOUCHER_BATCH_GENERATE',
    targetResource: 'RECOVER20 Voucher Batch (100 Codes)',
    ipAddress: '10.0.0.14',
    timestamp: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
  },
];

export class SecurityAdminAuditTrailRegistryService {
  getAll(): AdminAuditTrailRecord[] {
    return storageService.getItem<AdminAuditTrailRecord[]>(STORAGE_KEY, INITIAL_ADMIN_AUDIT_TRAIL_RECORDS);
  }
}

export const securityAdminAuditTrailRegistryService = new SecurityAdminAuditTrailRegistryService();
