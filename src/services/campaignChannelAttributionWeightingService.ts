/**
 * Campaign Channel Multi-Touch Weighting Audit Service
 */

import { storageService } from './storageService';

export interface AttributionWeightAuditRecord {
  id: string;
  channelName: string;
  firstTouchWeightPct: number;
  lastTouchWeightPct: number;
  linearWeightPct: number;
  totalAttributedSalesUsd: number;
}

const STORAGE_KEY = 'crm_attribution_weight_audits';

export const INITIAL_WEIGHT_AUDITS: AttributionWeightAuditRecord[] = [
  {
    id: 'w-aud-1',
    channelName: 'Google PPC Search Ads',
    firstTouchWeightPct: 40,
    lastTouchWeightPct: 40,
    linearWeightPct: 20,
    totalAttributedSalesUsd: 85000.0,
  },
  {
    id: 'w-aud-2',
    channelName: 'Meta Instagram Retargeting',
    firstTouchWeightPct: 40,
    lastTouchWeightPct: 40,
    linearWeightPct: 20,
    totalAttributedSalesUsd: 62000.0,
  },
];

export class CampaignChannelAttributionWeightingService {
  getAll(): AttributionWeightAuditRecord[] {
    return storageService.getItem<AttributionWeightAuditRecord[]>(STORAGE_KEY, INITIAL_WEIGHT_AUDITS);
  }
}

export const campaignChannelAttributionWeightingService = new CampaignChannelAttributionWeightingService();
