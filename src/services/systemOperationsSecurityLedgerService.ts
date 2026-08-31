/**
 * Enterprise Admin Operations Security Ledger Service
 */

import { storageService } from './storageService';

export interface AdminOpsSecurityRecord {
  id: string;
  adminUserName: string;
  actionCategory: string;
  targetResource: string;
  ipAddress: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_admin_ops_security_records';

export const INITIAL_ADMIN_OPS_SECURITY_RECORDS: AdminOpsSecurityRecord[] = [
  {
    id: 'adm-ops-sec-1',
    adminUserName: 'Saikiran (Super Admin)',
    actionCategory: 'FEATURE_FLAG_TOGGLE',
    targetResource: 'Enable Double Points Multiplier Engine',
    ipAddress: '192.168.1.45',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
  {
    id: 'adm-ops-sec-2',
    adminUserName: 'Jordan Lee (Manager)',
    actionCategory: 'VIP_OVERRIDE',
    targetResource: 'Perpetual Diamond Tier Lock Granted to CUST-1003',
    ipAddress: '10.0.0.18',
    timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
  },
];

export class SystemOperationsSecurityLedgerService {
  getAll(): AdminOpsSecurityRecord[] {
    return storageService.getItem<AdminOpsSecurityRecord[]>(STORAGE_KEY, INITIAL_ADMIN_OPS_SECURITY_RECORDS);
  }
}

export const systemOperationsSecurityLedgerService = new SystemOperationsSecurityLedgerService();
