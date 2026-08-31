/**
 * Custom Report Builder domain types
 */

export type ReportType = 
  | 'customer_summary'
  | 'purchase_analytics'
  | 'loyalty_performance'
  | 'retention_cohort'
  | 'feedback_nps'
  | 'campaign_roi'
  | 'churn_risk';

export type ExportFormat = 'csv' | 'json' | 'print';

export interface ReportConfig {
  id: string;
  name: string;
  type: ReportType;
  description: string;
  startDate: string;
  endDate: string;
  filterSegment?: string;
  filterTier?: string;
  includeCharts: boolean;
  selectedColumns: string[];
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export interface ReportColumnDefinition {
  key: string;
  label: string;
  type: 'text' | 'currency' | 'number' | 'date' | 'percentage' | 'badge';
}
