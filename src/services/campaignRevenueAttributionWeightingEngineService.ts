/**
 * Multi-Touch Revenue Attribution Calculation Engine Service
 */

import { storageService } from './storageService';

export interface AttributionEngineItem {
  id: string;
  channelName: string;
  uShapedAttributedRevenueUsd: number;
  linearAttributedRevenueUsd: number;
  firstTouchRevenueUsd: number;
  lastTouchRevenueUsd: number;
}

const STORAGE_KEY = 'crm_attribution_engine_items';

export const INITIAL_ATTRIBUTION_ENGINE_ITEMS: AttributionEngineItem[] = [
  {
    id: 'attr-eng-1',
    channelName: 'Google PPC Search Ads',
    uShapedAttributedRevenueUsd: 112000.0,
    linearAttributedRevenueUsd: 108000.0,
    firstTouchRevenueUsd: 124000.0,
    lastTouchRevenueUsd: 95000.0,
  },
  {
    id: 'attr-eng-2',
    channelName: 'Meta Instagram Retargeting',
    uShapedAttributedRevenueUsd: 68000.0,
    linearAttributedRevenueUsd: 62000.0,
    firstTouchRevenueUsd: 45000.0,
    lastTouchRevenueUsd: 82000.0,
  },
];

export class CampaignRevenueAttributionWeightingEngineService {
  getAll(): AttributionEngineItem[] {
    return storageService.getItem<AttributionEngineItem[]>(STORAGE_KEY, INITIAL_ATTRIBUTION_ENGINE_ITEMS);
  }
}

export const campaignRevenueAttributionWeightingEngineService = new CampaignRevenueAttributionWeightingEngineService();
