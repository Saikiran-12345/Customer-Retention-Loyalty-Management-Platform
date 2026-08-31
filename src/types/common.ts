/**
 * Common shared types across the Customer Retention & Loyalty Management Platform
 */

export type SortOrder = 'asc' | 'desc';

export interface PaginationParams {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface SortParams<T = string> {
  field: T;
  order: SortOrder;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface SelectOption<T = string> {
  label: string;
  value: T;
  description?: string;
  disabled?: boolean;
}

export interface MetricSummary {
  current: number;
  previous: number;
  changePercentage: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface BulkActionResponse {
  successCount: number;
  failureCount: number;
  errors: string[];
}
