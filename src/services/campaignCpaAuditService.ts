/**
 * Marketing Channel Cost Per Acquisition (CPA) Audit Service
 */

import { storageService } from './storageService';

export interface ChannelCpaItem {
  id: string;
  channelName: string;
  totalAdSpendUsd: number;
  newCustomersAcquired: number;
  costPerAcquisitionCpa: number; // Spend / Acquired
  targetCpaThresholdUsd: number;
  cpaStatus: 'under_target' | 'on_target' | 'over_budget';
}

const STORAGE_KEY = 'crm_channel_cpas';

export const INITIAL_CHANNEL_CPAS: ChannelCpaItem[] = [
  {
    id: 'cpa-1',
    channelName: 'Google Paid Search PPC',
    totalAdSpendUsd: 14500.0,
    newCustomersAcquired: 320,
    costPerAcquisitionCpa: 45.31,
    targetCpaThresholdUsd: 50.0,
    cpaStatus: 'under_target',
  },
  {
    id: 'cpa-2',
    channelName: 'Meta Instagram Retargeting Ads',
    totalAdSpendUsd: 18200.0,
    newCustomersAcquired: 280,
    costPerAcquisitionCpa: 65.0,
    targetCpaThresholdUsd: 55.0,
    cpaStatus: 'over_budget',
  },
];

export class CampaignCpaAuditService {
  getAll(): ChannelCpaItem[] {
    return storageService.getItem<ChannelCpaItem[]>(STORAGE_KEY, INITIAL_CHANNEL_CPAS);
  }
}

export const campaignCpaAuditService = new CampaignCpaAuditService();
