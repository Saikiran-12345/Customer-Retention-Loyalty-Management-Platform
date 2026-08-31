/**
 * Custom Report Dataset Query Builder & Aggregator Engine
 */

import { Customer, PurchaseRecord } from '../types';

export interface ReportQueryConfig {
  dateRangeStart?: string;
  dateRangeEnd?: string;
  includedTiers?: string[];
  includedSegments?: string[];
  minSpend?: number;
  maxSpend?: number;
  selectedColumns: string[];
}

export interface GeneratedReportRow {
  id: string;
  [key: string]: any;
}

export interface GeneratedReportResult {
  rows: GeneratedReportRow[];
  totalRows: number;
  aggregateTotalSpend: number;
  aggregateTotalPoints: number;
  averageSpendPerRow: number;
}

/**
 * Filters customer and order data and outputs customizable report dataset rows
 */
export function buildCustomReportDataset(
  customers: Customer[],
  purchases: PurchaseRecord[],
  config: ReportQueryConfig
): GeneratedReportResult {
  let filtered = [...customers];

  if (config.includedTiers && config.includedTiers.length > 0) {
    filtered = filtered.filter(c => config.includedTiers!.includes(c.loyaltyTier));
  }

  if (config.includedSegments && config.includedSegments.length > 0) {
    filtered = filtered.filter(c => config.includedSegments!.includes(c.segment));
  }

  if (config.minSpend !== undefined) {
    filtered = filtered.filter(c => c.totalSpend >= config.minSpend!);
  }

  if (config.maxSpend !== undefined) {
    filtered = filtered.filter(c => c.totalSpend <= config.maxSpend!);
  }

  const rows: GeneratedReportRow[] = filtered.map(c => {
    const row: GeneratedReportRow = { id: c.id };
    config.selectedColumns.forEach(col => {
      row[col] = (c as any)[col];
    });
    return row;
  });

  const aggregateTotalSpend = filtered.reduce((sum, c) => sum + c.totalSpend, 0);
  const aggregateTotalPoints = filtered.reduce((sum, c) => sum + c.loyaltyPoints, 0);
  const averageSpendPerRow = filtered.length > 0 ? Math.round(aggregateTotalSpend / filtered.length) : 0;

  return {
    rows,
    totalRows: filtered.length,
    aggregateTotalSpend,
    aggregateTotalPoints,
    averageSpendPerRow,
  };
}
