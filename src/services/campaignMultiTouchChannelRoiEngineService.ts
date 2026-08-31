/**
 * Channel Multi-Touch ROI & Net Margin Engine Service
 */

import { storageService } from './storageService';

export interface MultiTouchRoiEngineItem {
  id: string;
  channelName: string;
  adSpendUsd: number;
  attributedRevenueUsd: number;
  netMarginProfitUsd: number;
  roiMultiple: number;
}

const STORAGE_KEY = 'crm_multitouch_roi_engine_items';

export const INITIAL_MULTITOUCH_ROI_ITEMS: MultiTouchRoiEngineItem[] = [
  {
    id: 'roi-eng-1',
    channelName: 'Google PPC Search Ads',
    adSpendUsd: 15000.0,
    attributedRevenueUsd: 112000.0,
    netMarginProfitUsd: 97000.0,
    roiMultiple: 7.47,
  },
  {
    id: 'roi-eng-2',
    channelName: 'Meta Instagram Retargeting',
    adSpendUsd: 12000.0,
    attributedRevenueUsd: 68000.0,
    netMarginProfitUsd: 56000.0,
    roiMultiple: 5.67,
  },
];

export class CampaignMultiTouchChannelRoiEngineService {
  getAll(): MultiTouchRoiEngineItem[] {
    return storageService.getItem<MultiTouchRoiEngineItem[]>(STORAGE_KEY, INITIAL_MULTITOUCH_ROI_ITEMS);
  }
}

export const campaignMultiTouchChannelRoiEngineService = new CampaignMultiTouchChannelRoiEngineService();
