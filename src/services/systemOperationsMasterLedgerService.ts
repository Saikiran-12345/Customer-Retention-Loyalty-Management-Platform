/**
 * Enterprise Admin Operations Audit Trail Master Ledger Service
 */

import { storageService } from './storageService';

export interface OperationsMasterRecord {
  id: string;
  adminUserName: string;
  actionCategory: string;
  targetResource: string;
  ipAddress: string;
  timestamp: string;
}

const STORAGE_KEY = 'crm_operations_master_records';

export const INITIAL_OPERATIONS_MASTER_RECORDS: OperationsMasterRecord[] = [
  {
    id: 'op-mst-1',
    adminUserName: 'Saikiran (Super Admin)',
    actionCategory: 'FEATURE_FLAG_TOGGLE',
    targetResource: 'Enable Double Points Multiplier Engine',
    ipAddress: '192.168.1.45',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'op-mst-2',
    adminUserName: 'Jordan Lee (Manager)',
    actionCategory: 'VIP_OVERRIDE',
    targetResource: 'Perpetual Diamond Tier Lock Granted to CUST-1003',
    ipAddress: '10.0.0.18',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
];

export class SystemOperationsMasterLedgerService {
  getAll(): OperationsMasterRecord[] {
    return storageService.getItem<OperationsMasterRecord[]>(STORAGE_KEY, INITIAL_OPERATIONS_MASTER_RECORDS);
  }
}

export const systemOperationsMasterLedgerService = new SystemOperationsMasterLedgerService();
