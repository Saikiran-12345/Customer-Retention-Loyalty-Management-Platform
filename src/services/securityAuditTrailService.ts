/**
 * System Security & Administrative Audit Trail Logging Service
 */

import { storageService } from './storageService';

export interface SecurityAuditRecord {
  id: string;
  action: 'LOGIN_SUCCESS' | 'PASSWORD_CHANGE' | 'ROLE_UPDATE' | 'CUSTOMER_EXPORT' | 'SETTINGS_MUTATED';
  actorName: string;
  actorEmail: string;
  ipAddress: string;
  userAgent: string;
  status: 'SUCCESS' | 'DENIED' | 'FLAGGED';
  timestamp: string;
  details: string;
}

const STORAGE_KEY = 'crm_security_audit_logs';

export const INITIAL_SECURITY_LOGS: SecurityAuditRecord[] = [
  {
    id: 'sec-1',
    action: 'LOGIN_SUCCESS',
    actorName: 'Sarah Jenkins',
    actorEmail: 'sarah.jenkins@company.com',
    ipAddress: '192.168.1.149',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    status: 'SUCCESS',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    details: 'User authenticated successfully via 2FA session.',
  },
  {
    id: 'sec-2',
    action: 'CUSTOMER_EXPORT',
    actorName: 'Sarah Jenkins',
    actorEmail: 'sarah.jenkins@company.com',
    ipAddress: '192.168.1.149',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    status: 'SUCCESS',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    details: 'Exported 1,240 customer profiles to CSV file.',
  },
];

export class SecurityAuditTrailService {
  getAll(): SecurityAuditRecord[] {
    return storageService.getItem<SecurityAuditRecord[]>(STORAGE_KEY, INITIAL_SECURITY_LOGS);
  }

  logEvent(
    action: SecurityAuditRecord['action'],
    actorName: string,
    actorEmail: string,
    details: string,
    status: SecurityAuditRecord['status'] = 'SUCCESS'
  ): SecurityAuditRecord {
    const list = this.getAll();
    const record: SecurityAuditRecord = {
      id: `sec-${Date.now()}`,
      action,
      actorName,
      actorEmail,
      ipAddress: '192.168.1.149',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      status,
      timestamp: new Date().toISOString(),
      details,
    };

    list.unshift(record);
    storageService.setItem(STORAGE_KEY, list);
    return record;
  }
}

export const securityAuditTrailService = new SecurityAuditTrailService();
