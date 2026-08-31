/**
 * Analytics and Charting domain types
 */

export type TimeRangePreset = '7d' | '30d' | '90d' | '12m' | 'all' | 'custom';

export interface TimeSeriesDataPoint {
  date: string;
  label?: string;
  revenue: number;
  ordersCount: number;
  newCustomers: number;
  retainedCustomers: number;
  pointsEarned: number;
  pointsRedeemed: number;
  churnCount: number;
}

export interface SegmentDistributionData {
  segmentName: string;
  customerCount: number;
  percentage: number;
  totalRevenue: number;
  averageLtv: number;
}

export interface TierDistributionData {
  tierName: string;
  customerCount: number;
  percentage: number;
  totalPointsBalance: number;
}

export interface CategoryRevenueData {
  category: string;
  revenue: number;
  ordersCount: number;
  sharePercentage: number;
}

export interface RetentionCohortData {
  cohortMonth: string;
  size: number;
  m0: number;
  m1: number;
  m2: number;
  m3: number;
  m4: number;
  m5: number;
  m6: number;
}

export interface AnalyticsFilterParams {
  timeRange: TimeRangePreset;
  startDate?: string;
  endDate?: string;
  segment?: string;
  loyaltyTier?: string;
}
