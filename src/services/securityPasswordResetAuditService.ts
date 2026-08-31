/**
 * Staff & Customer Password Reset Security Audit Service
 */

import { storageService } from './storageService';

export interface PasswordResetAuditRecord {
  id: string;
  userAccountEmail: string;
  resetRequestType: 'self_service_email' | 'admin_forced_reset' | 'security_breach_lockout';
  requestedIpAddress: string;
  status: 'completed' | 'pending_verification' | 'expired';
  requestedAt: string;
}

const STORAGE_KEY = 'crm_password_resets';

export const INITIAL_PASSWORD_RESETS: PasswordResetAuditRecord[] = [
  {
    id: 'pwd-101',
    userAccountEmail: 'sarah.jenkins@example.com',
    resetRequestType: 'self_service_email',
    requestedIpAddress: '192.168.1.45',
    status: 'completed',
    requestedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pwd-102',
    userAccountEmail: 'alex.morgan@company.internal',
    resetRequestType: 'admin_forced_reset',
    requestedIpAddress: '10.0.0.12',
    status: 'completed',
    requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SecurityPasswordResetAuditService {
  getAll(): PasswordResetAuditRecord[] {
    return storageService.getItem<PasswordResetAuditRecord[]>(STORAGE_KEY, INITIAL_PASSWORD_RESETS);
  }
}

export const securityPasswordResetAuditService = new SecurityPasswordResetAuditService();
