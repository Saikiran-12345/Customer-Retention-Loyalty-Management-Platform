/**
 * Enterprise Data Warehouse ETL & Real-Time Sync Service
 */

import { storageService } from './storageService';

export interface DataWarehouseSyncItem {
  id: string;
  warehouseType: 'Snowflake' | 'Google BigQuery' | 'Amazon Redshift' | 'Databricks';
  syncMode: 'realtime_cdc' | 'hourly_batch' | 'daily_etl';
  recordsSyncedToday: number;
  lastSyncTimestamp: string;
  syncStatus: 'healthy' | 'syncing' | 'failed_retry';
}

const STORAGE_KEY = 'crm_warehouse_syncs';

export const INITIAL_WAREHOUSE_SYNCS: DataWarehouseSyncItem[] = [
  {
    id: 'wh-1',
    warehouseType: 'Snowflake',
    syncMode: 'realtime_cdc',
    recordsSyncedToday: 145000,
    lastSyncTimestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    syncStatus: 'healthy',
  },
  {
    id: 'wh-2',
    warehouseType: 'Google BigQuery',
    syncMode: 'hourly_batch',
    recordsSyncedToday: 89000,
    lastSyncTimestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    syncStatus: 'healthy',
  },
];

export class EnterpriseDataWarehouseSyncService {
  getAll(): DataWarehouseSyncItem[] {
    return storageService.getItem<DataWarehouseSyncItem[]>(STORAGE_KEY, INITIAL_WAREHOUSE_SYNCS);
  }
}

export const enterpriseDataWarehouseSyncService = new EnterpriseDataWarehouseSyncService();
