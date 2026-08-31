/**
 * System Health, Memory Usage & API Latency Monitor Service
 */

import { storageService } from './storageService';

export interface PerformanceHealthMetric {
  id: string;
  subsystemName: string;
  averageResponseTimeMs: number;
  cpuUsagePercentage: number;
  memoryAllocatedMb: number;
  healthStatus: 'healthy' | 'degraded' | 'critical';
  lastChecked: string;
}

const STORAGE_KEY = 'crm_system_performance';

export const INITIAL_PERFORMANCE_METRICS: PerformanceHealthMetric[] = [
  {
    id: 'sys-perf-1',
    subsystemName: 'LocalStorage Persistence Cache Engine',
    averageResponseTimeMs: 4.2,
    cpuUsagePercentage: 2.1,
    memoryAllocatedMb: 18.5,
    healthStatus: 'healthy',
    lastChecked: new Date().toISOString(),
  },
  {
    id: 'sys-perf-2',
    subsystemName: 'RFM 5-Cluster Machine Learning Classifier',
    averageResponseTimeMs: 14.8,
    cpuUsagePercentage: 6.5,
    memoryAllocatedMb: 42.0,
    healthStatus: 'healthy',
    lastChecked: new Date().toISOString(),
  },
  {
    id: 'sys-perf-3',
    subsystemName: 'Recharts Real-time Data Visualization Engine',
    averageResponseTimeMs: 8.5,
    cpuUsagePercentage: 4.0,
    memoryAllocatedMb: 28.0,
    healthStatus: 'healthy',
    lastChecked: new Date().toISOString(),
  },
];

export class SystemPerformanceMonitorService {
  getAll(): PerformanceHealthMetric[] {
    return storageService.getItem<PerformanceHealthMetric[]>(STORAGE_KEY, INITIAL_PERFORMANCE_METRICS);
  }
}

export const systemPerformanceMonitorService = new SystemPerformanceMonitorService();
