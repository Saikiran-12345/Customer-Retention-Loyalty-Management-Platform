/**
 * Churn Sensitivity SLA Outreach Benchmark Service
 */

import { storageService } from './storageService';

export interface ChurnSlaBenchmarkItem {
  id: string;
  riskBand: string; // e.g. "Critical Risk (81-100)"
  slaTargetOutreachHours: number; // e.g. 2 hrs
  actualAvgOutreachHours: number;
  complianceRatePct: number;
}

const STORAGE_KEY = 'crm_churn_sla_benchmarks';

export const INITIAL_CHURN_SLA_BENCHMARKS: ChurnSlaBenchmarkItem[] = [
  {
    id: 'ch-sla-1',
    riskBand: 'Critical Churn Risk (81-100)',
    slaTargetOutreachHours: 2.0,
    actualAvgOutreachHours: 1.4,
    complianceRatePct: 98.2,
  },
  {
    id: 'ch-sla-2',
    riskBand: 'High Churn Risk (61-80)',
    slaTargetOutreachHours: 8.0,
    actualAvgOutreachHours: 5.6,
    complianceRatePct: 94.5,
  },
];

export class ChurnScoreSensitivitySlaBenchmarkService {
  getAll(): ChurnSlaBenchmarkItem[] {
    return storageService.getItem<ChurnSlaBenchmarkItem[]>(STORAGE_KEY, INITIAL_CHURN_SLA_BENCHMARKS);
  }
}

export const churnScoreSensitivitySlaBenchmarkService = new ChurnScoreSensitivitySlaBenchmarkService();
