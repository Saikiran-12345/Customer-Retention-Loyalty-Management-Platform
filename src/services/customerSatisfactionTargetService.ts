/**
 * CSAT KPI Targets & Service Level Agreement (SLA) Benchmark Service
 */

import { storageService } from './storageService';

export interface CSATSlaTarget {
  id: string;
  targetName: string;
  minCsatRatingTarget: number; // e.g. 4.5
  minNpsScoreTarget: number; // e.g. 50
  maxResponseTimeHours: number; // e.g. 4
  minResolutionRatePct: number; // e.g. 95%
  isStrictEnforcement: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_csat_sla_targets';

export const INITIAL_SLA_TARGETS: CSATSlaTarget[] = [
  {
    id: 'sla-1',
    targetName: 'VIP Customer Support SLA Benchmark',
    minCsatRatingTarget: 4.8,
    minNpsScoreTarget: 70,
    maxResponseTimeHours: 1,
    minResolutionRatePct: 98,
    isStrictEnforcement: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sla-2',
    targetName: 'Standard Customer Service Target',
    minCsatRatingTarget: 4.2,
    minNpsScoreTarget: 45,
    maxResponseTimeHours: 6,
    minResolutionRatePct: 92,
    isStrictEnforcement: false,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerSatisfactionTargetService {
  getAll(): CSATSlaTarget[] {
    return storageService.getItem<CSATSlaTarget[]>(STORAGE_KEY, INITIAL_SLA_TARGETS);
  }

  createTarget(target: Omit<CSATSlaTarget, 'id' | 'createdAt'>): CSATSlaTarget {
    const list = this.getAll();
    const item: CSATSlaTarget = {
      ...target,
      id: `sla-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerSatisfactionTargetService = new CustomerSatisfactionTargetService();
