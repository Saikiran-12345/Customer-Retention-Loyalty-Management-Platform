/**
 * Activity Log & Audit Trail Service
 */

import { storageService } from './storageService';
import { ActivityLogItem, ActivityLogFilterState, ActivityActionCategory, ActivitySeverity } from '../types';
import { INITIAL_ACTIVITY_LOGS } from '../constants/initialData';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';

const STORAGE_KEY = 'crm_activity_logs';

export class ActivityLogService {
  getAll(): ActivityLogItem[] {
    return storageService.getItem<ActivityLogItem[]>(STORAGE_KEY, INITIAL_ACTIVITY_LOGS);
  }

  log(
    category: ActivityActionCategory,
    action: string,
    description: string,
    performerName: string = 'System Admin',
    performerRole: string = 'admin',
    targetEntityId?: string,
    targetEntityName?: string,
    severity: ActivitySeverity = 'info'
  ): ActivityLogItem {
    const logs = this.getAll();
    const newLog: ActivityLogItem = {
      id: `act-${Date.now()}`,
      category,
      action,
      description,
      performerName,
      performerRole,
      targetEntityId,
      targetEntityName,
      severity,
      timestamp: new Date().toISOString(),
    };

    logs.unshift(newLog);
    // Keep max 500 logs to prevent infinite storage bloat
    if (logs.length > 500) {
      logs.length = 500;
    }
    storageService.setItem(STORAGE_KEY, logs);
    return newLog;
  }

  query(
    filters: ActivityLogFilterState,
    page: number = 1,
    pageSize: number = 15
  ) {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, [
        'action',
        'description',
        'performerName',
        'targetEntityName',
      ]);
    }

    if (filters.category && filters.category !== 'all') {
      result = result.filter(a => a.category === filters.category);
    }

    if (filters.severity && filters.severity !== 'all') {
      result = result.filter(a => a.severity === filters.severity);
    }

    result = sortItems(result, 'timestamp', 'desc');
    return paginateItems(result, page, pageSize);
  }
}

export const activityLogService = new ActivityLogService();
