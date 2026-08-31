/**
 * Multi-Touch Campaign Attribution Weighting Service
 */

import { storageService } from './storageService';

export interface AttributionWeightItem {
  id: string;
  attributionModelName: 'Linear Touch' | 'First Click (100%)' | 'Last Touch (100%)' | 'U-Shaped Multi-Touch';
  firstTouchWeightPct: number; // e.g. 40%
  leadCreationWeightPct: number; // e.g. 20%
  lastTouchWeightPct: number; // e.g. 40%
  isActiveModel: boolean;
}

const STORAGE_KEY = 'crm_attribution_weights';

export const INITIAL_ATTRIBUTION_WEIGHTS: AttributionWeightItem[] = [
  {
    id: 'attr-w-1',
    attributionModelName: 'U-Shaped Multi-Touch',
    firstTouchWeightPct: 40,
    leadCreationWeightPct: 20,
    lastTouchWeightPct: 40,
    isActiveModel: true,
  },
  {
    id: 'attr-w-2',
    attributionModelName: 'Last Touch (100%)',
    firstTouchWeightPct: 0,
    leadCreationWeightPct: 0,
    lastTouchWeightPct: 100,
    isActiveModel: false,
  },
];

export class CampaignRevenueAttributionWeightService {
  getAll(): AttributionWeightItem[] {
    return storageService.getItem<AttributionWeightItem[]>(STORAGE_KEY, INITIAL_ATTRIBUTION_WEIGHTS);
  }
}

export const campaignRevenueAttributionWeightService = new CampaignRevenueAttributionWeightService();
