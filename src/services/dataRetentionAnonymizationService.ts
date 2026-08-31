/**
 * Data Retention & GDPR Auto-Anonymization Policy Service
 */

import { storageService } from './storageService';

export interface DataRetentionPolicy {
  id: string;
  dataType: 'inactive_customer_pii' | 'audit_logs' | 'survey_responses' | 'communication_history';
  retentionPeriodMonths: number; // e.g. 24, 36, 60 months
  autoAnonymizePii: boolean;
  totalRecordsAnonymized: number;
  lastRunTimestamp: string;
}

const STORAGE_KEY = 'crm_data_retention_policies';

export const INITIAL_RETENTION_POLICIES: DataRetentionPolicy[] = [
  {
    id: 'ret-pol-1',
    dataType: 'inactive_customer_pii',
    retentionPeriodMonths: 36,
    autoAnonymizePii: true,
    totalRecordsAnonymized: 450,
    lastRunTimestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ret-pol-2',
    dataType: 'communication_history',
    retentionPeriodMonths: 24,
    autoAnonymizePii: true,
    totalRecordsAnonymized: 1280,
    lastRunTimestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class DataRetentionAnonymizationService {
  getAll(): DataRetentionPolicy[] {
    return storageService.getItem<DataRetentionPolicy[]>(STORAGE_KEY, INITIAL_RETENTION_POLICIES);
  }
}

export const dataRetentionAnonymizationService = new DataRetentionAnonymizationService();
