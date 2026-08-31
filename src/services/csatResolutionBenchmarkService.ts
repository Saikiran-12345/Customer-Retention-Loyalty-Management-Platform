/**
 * CSAT First-Contact Resolution & SLA Benchmark Service
 */

import { storageService } from './storageService';

export interface CsatBenchmarkMetric {
  id: string;
  departmentName: string;
  averageResolutionTimeHours: number;
  firstContactResolutionRatePct: number;
  customerSatisfactionScoreAvg: number;
  totalTicketsEvaluated: number;
}

const STORAGE_KEY = 'crm_csat_benchmarks';

export const INITIAL_BENCHMARK_METRICS: CsatBenchmarkMetric[] = [
  {
    id: 'bm-1',
    departmentName: 'VIP Loyalty Help Desk',
    averageResolutionTimeHours: 1.8,
    firstContactResolutionRatePct: 94.2,
    customerSatisfactionScoreAvg: 4.8,
    totalTicketsEvaluated: 340,
  },
  {
    id: 'bm-2',
    departmentName: 'Order Billing & Refunds',
    averageResolutionTimeHours: 4.5,
    firstContactResolutionRatePct: 82.0,
    customerSatisfactionScoreAvg: 4.3,
    totalTicketsEvaluated: 520,
  },
  {
    id: 'bm-3',
    departmentName: 'General Shipping Support',
    averageResolutionTimeHours: 6.2,
    firstContactResolutionRatePct: 76.5,
    customerSatisfactionScoreAvg: 4.0,
    totalTicketsEvaluated: 890,
  },
];

export class CsatResolutionBenchmarkService {
  getAll(): CsatBenchmarkMetric[] {
    return storageService.getItem<CsatBenchmarkMetric[]>(STORAGE_KEY, INITIAL_BENCHMARK_METRICS);
  }
}

export const csatResolutionBenchmarkService = new CsatResolutionBenchmarkService();
