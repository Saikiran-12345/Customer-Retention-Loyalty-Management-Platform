/**
 * Activity Log and System Audit Trail domain types
 */

export type ActivityActionCategory = 
  | 'customer'
  | 'purchase'
  | 'loyalty'
  | 'reward'
  | 'retention'
  | 'feedback'
  | 'followup'
  | 'task'
  | 'campaign'
  | 'system'
  | 'auth';

export type ActivitySeverity = 'info' | 'success' | 'warning' | 'error';

export interface ActivityLogItem {
  id: string;
  category: ActivityActionCategory;
  action: string;
  description: string;
  performerName: string;
  performerRole: string;
  targetEntityId?: string;
  targetEntityName?: string;
  metadata?: Record<string, any>;
  severity: ActivitySeverity;
  timestamp: string;
}

export interface ActivityLogFilterState {
  searchQuery: string;
  category: ActivityActionCategory | 'all';
  severity: ActivitySeverity | 'all';
  performer?: string;
  dateFrom?: string;
  dateTo?: string;
}
