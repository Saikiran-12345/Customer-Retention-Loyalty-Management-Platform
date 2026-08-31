/**
 * Customer Retention Platform System Health & Service Status Registry
 */

import { storageService } from './storageService';

export interface SystemStatusRegistryItem {
  id: string;
  serviceComponent: string;
  uptimePercentage: number;
  avgResponseTimeMs: number;
  serviceStatus: 'operational' | 'degraded_performance' | 'maintenance';
  lastHealthCheckTime: string;
}

const STORAGE_KEY = 'crm_system_status_registry_items';

export const INITIAL_SYSTEM_STATUS_ITEMS: SystemStatusRegistryItem[] = [
  {
    id: 'sys-stat-1',
    serviceComponent: 'Loyalty Points Engine API',
    uptimePercentage: 99.99,
    avgResponseTimeMs: 42,
    serviceStatus: 'operational',
    lastHealthCheckTime: new Date().toISOString(),
  },
  {
    id: 'sys-stat-2',
    serviceComponent: 'Predictive Churn Risk ML Pipeline',
    uptimePercentage: 99.95,
    avgResponseTimeMs: 115,
    serviceStatus: 'operational',
    lastHealthCheckTime: new Date().toISOString(),
  },
  {
    id: 'sys-stat-3',
    serviceComponent: 'Omnichannel Email & SMS Webhook Router',
    uptimePercentage: 99.98,
    avgResponseTimeMs: 38,
    serviceStatus: 'operational',
    lastHealthCheckTime: new Date().toISOString(),
  },
];

export class EnterpriseSystemStatusRegistryService {
  getAll(): SystemStatusRegistryItem[] {
    return storageService.getItem<SystemStatusRegistryItem[]>(STORAGE_KEY, INITIAL_SYSTEM_STATUS_ITEMS);
  }
}

export const enterpriseSystemStatusRegistryService = new EnterpriseSystemStatusRegistryService();
