/**
 * Campaign Channel Multi-Touch ROI & Net Profit Calculator Service
 */

import { storageService } from './storageService';

export interface ChannelRoiCalculatorRecord {
  id: string;
  channelName: string;
  totalAdSpendUsd: number;
  uShapedAttributedRevenueUsd: number;
  netChannelProfitUsd: number;
  roiMultiple: number; // e.g. 8.5x
}

const STORAGE_KEY = 'crm_channel_roi_calculator_records';

export const INITIAL_CHANNEL_ROI_RECORDS: ChannelRoiCalculatorRecord[] = [
  {
    id: 'roi-calc-1',
    channelName: 'Google PPC Search Ads',
    totalAdSpendUsd: 15000.0,
    uShapedAttributedRevenueUsd: 112000.0,
    netChannelProfitUsd: 97000.0,
    roiMultiple: 7.47,
  },
  {
    id: 'roi-calc-2',
    channelName: 'Meta Instagram Retargeting',
    totalAdSpendUsd: 12000.0,
    uShapedAttributedRevenueUsd: 68000.0,
    netChannelProfitUsd: 56000.0,
    roiMultiple: 5.67,
  },
];

export class CampaignChannelMultiTouchRoiCalculatorService {
  getAll(): ChannelRoiCalculatorRecord[] {
    return storageService.getItem<ChannelRoiCalculatorRecord[]>(STORAGE_KEY, INITIAL_CHANNEL_ROI_RECORDS);
  }
}

export const campaignChannelMultiTouchRoiCalculatorService = new CampaignChannelMultiTouchRoiCalculatorService();
