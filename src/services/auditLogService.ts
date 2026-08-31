/**
 * System Security & Audit Log Management Service
 */

import { storageService } from './storageService';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorEmail: string;
  actorRole: string;
  actionType: 'create' | 'update' | 'delete' | 'export' | 'login' | 'points_grant' | 'campaign_launch';
  targetModule: 'customers' | 'purchases' | 'loyalty' | 'rewards' | 'retention' | 'campaigns' | 'feedback' | 'settings';
  targetEntityId?: string;
  description: string;
  ipAddress: string;
}

const STORAGE_KEY = 'crm_system_audit_logs';

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'audit-1',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    actorEmail: 'sarah.jenkins@loyaltycrm.com',
    actorRole: 'admin',
    actionType: 'points_grant',
    targetModule: 'loyalty',
    targetEntityId: 'cust-101',
    description: 'Granted 250 goodwill bonus points for CSAT feedback resolution.',
    ipAddress: '192.168.1.45',
  },
  {
    id: 'audit-2',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    actorEmail: 'sarah.jenkins@loyaltycrm.com',
    actorRole: 'admin',
    actionType: 'campaign_launch',
    targetModule: 'campaigns',
    targetEntityId: 'cmp-102',
    description: 'Deployed automated win-back 15% discount campaign.',
    ipAddress: '192.168.1.45',
  },
  {
    id: 'audit-3',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    actorEmail: 'alex.manager@loyaltycrm.com',
    actorRole: 'manager',
    actionType: 'update',
    targetModule: 'customers',
    targetEntityId: 'cust-103',
    description: 'Updated customer preferences and address billing info.',
    ipAddress: '192.168.1.88',
  },
];

export class AuditLogService {
  getAll(): AuditLogEntry[] {
    return storageService.getItem<AuditLogEntry[]>(STORAGE_KEY, INITIAL_AUDIT_LOGS);
  }

  logEvent(
    actorEmail: string,
    actorRole: string,
    actionType: AuditLogEntry['actionType'],
    targetModule: AuditLogEntry['targetModule'],
    description: string,
    targetEntityId?: string
  ): AuditLogEntry {
    const logs = this.getAll();
    const entry: AuditLogEntry = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorEmail,
      actorRole,
      actionType,
      targetModule,
      targetEntityId,
      description,
      ipAddress: '127.0.0.1',
    };

    logs.unshift(entry);
    storageService.setItem(STORAGE_KEY, logs);
    return entry;
  }
}

export const auditLogService = new AuditLogService();
