/**
 * Enterprise Security Audit & IP Address Whitelist Service
 */

import { storageService } from './storageService';

export interface IpWhitelistRule {
  id: string;
  ipAddressCidr: string; // e.g. "192.168.1.0/24"
  labelDescription: string;
  allowedRoleAccess: 'admin' | 'staff' | 'all';
  lastAccessed: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_ip_whitelist';

export const INITIAL_IP_WHITELIST: IpWhitelistRule[] = [
  {
    id: 'ip-rule-1',
    ipAddressCidr: '192.168.1.0/24',
    labelDescription: 'Headquarters Office HQ Subnet',
    allowedRoleAccess: 'all',
    lastAccessed: new Date().toISOString(),
    isActive: true,
  },
  {
    id: 'ip-rule-2',
    ipAddressCidr: '10.0.0.0/16',
    labelDescription: 'AWS Virtual Private Cloud (VPC) Gateway',
    allowedRoleAccess: 'admin',
    lastAccessed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
];

export class SecurityAuditIpWhitelistService {
  getAll(): IpWhitelistRule[] {
    return storageService.getItem<IpWhitelistRule[]>(STORAGE_KEY, INITIAL_IP_WHITELIST);
  }

  createRule(rule: Omit<IpWhitelistRule, 'id' | 'lastAccessed'>): IpWhitelistRule {
    const list = this.getAll();
    const item: IpWhitelistRule = {
      ...rule,
      id: `ip-rule-${Date.now()}`,
      lastAccessed: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const securityAuditIpWhitelistService = new SecurityAuditIpWhitelistService();
