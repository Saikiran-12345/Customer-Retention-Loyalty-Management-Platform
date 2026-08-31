/**
 * Multi-Touch Channel ROI Attribution Calculation Service
 */

import { storageService } from './storageService';

export interface MultiTouchRoiItem {
  id: string;
  campaignChannel: string;
  attributedRevenueUsd: number;
  totalAdCostUsd: number;
  attributedNetRoiPct: number; // ((Rev - Cost) / Cost) * 100
  attributionModelUsed: string;
}

const STORAGE_KEY = 'crm_multitouch_roi_items';

export const INITIAL_MULTITOUCH_ROIS: MultiTouchRoiItem[] = [
  {
    id: 'roi-mt-1',
    campaignChannel: 'Google PPC Paid Search',
    attributedRevenueUsd: 85000.0,
    totalAdCostUsd: 14500.0,
    attributedNetRoiPct: 486.2,
    attributionModelUsed: 'U-Shaped Multi-Touch (40/20/40)',
  },
  {
    id: 'roi-mt-2',
    campaignChannel: 'Meta Instagram VIP Retargeting',
    attributedRevenueUsd: 62000.0,
    totalAdCostUsd: 18200.0,
    attributedNetRoiPct: 240.6,
    attributionModelUsed: 'U-Shaped Multi-Touch (40/20/40)',
  },
];

export class CampaignMultiTouchRoiEngineService {
  getAll(): MultiTouchRoiItem[] {
    return storageService.getItem<MultiTouchRoiItem[]>(STORAGE_KEY, INITIAL_MULTITOUCH_ROIS);
  }
}

export const campaignMultiTouchRoiEngineService = new CampaignMultiTouchRoiEngineService();
