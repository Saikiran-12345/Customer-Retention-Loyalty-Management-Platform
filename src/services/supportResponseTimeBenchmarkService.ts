/**
 * Support Ticket Response Time SLA Benchmark Service
 */

import { storageService } from './storageService';

export interface ResponseTimeBenchmarkItem {
  id: string;
  channelName: 'Live Chat' | 'Email Support' | 'VIP Phone Concierge' | 'Social DM';
  averageFirstResponseTimeSeconds: number;
  slaTargetResponseTimeSeconds: number;
  slaComplianceRatePct: number;
  benchmarkStatus: 'exceeding_sla' | 'meeting_sla' | 'breached';
}

const STORAGE_KEY = 'crm_response_time_benchmarks';

export const INITIAL_RESPONSE_BENCHMARKS: ResponseTimeBenchmarkItem[] = [
  {
    id: 'resp-bnch-1',
    channelName: 'Live Chat',
    averageFirstResponseTimeSeconds: 42,
    slaTargetResponseTimeSeconds: 60,
    slaComplianceRatePct: 96.5,
    benchmarkStatus: 'exceeding_sla',
  },
  {
    id: 'resp-bnch-2',
    channelName: 'VIP Phone Concierge',
    averageFirstResponseTimeSeconds: 18,
    slaTargetResponseTimeSeconds: 30,
    slaComplianceRatePct: 98.8,
    benchmarkStatus: 'exceeding_sla',
  },
];

export class SupportResponseTimeBenchmarkService {
  getAll(): ResponseTimeBenchmarkItem[] {
    return storageService.getItem<ResponseTimeBenchmarkItem[]>(STORAGE_KEY, INITIAL_RESPONSE_BENCHMARKS);
  }
}

export const supportResponseTimeBenchmarkService = new SupportResponseTimeBenchmarkService();
