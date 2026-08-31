/**
 * Omnichannel Audience Campaign Reach & Impressions Matrix Service
 */

import { storageService } from './storageService';

export interface CampaignReachMatrixRecord {
  id: string;
  campaignTitle: string;
  targetSegment: string;
  totalAudienceReached: number;
  openEngagementPct: number;
  conversionSalesUsd: number;
}

const STORAGE_KEY = 'crm_campaign_reach_matrix_records';

export const INITIAL_REACH_MATRIX_RECORDS: CampaignReachMatrixRecord[] = [
  {
    id: 'cmp-rch-1',
    campaignTitle: 'Black Friday VIP Preview Drip',
    targetSegment: 'VIP Platinum & Diamond',
    totalAudienceReached: 14500,
    openEngagementPct: 48.5,
    conversionSalesUsd: 124000.0,
  },
  {
    id: 'cmp-rch-2',
    campaignTitle: 'Weekend Double Points SMS Text',
    targetSegment: 'All Active Members',
    totalAudienceReached: 8900,
    openEngagementPct: 94.2,
    conversionSalesUsd: 85000.0,
  },
];

export class OmnichannelCampaignAudienceReachMatrixService {
  getAll(): CampaignReachMatrixRecord[] {
    return storageService.getItem<CampaignReachMatrixRecord[]>(STORAGE_KEY, INITIAL_REACH_MATRIX_RECORDS);
  }
}

export const omnichannelCampaignAudienceReachMatrixService = new OmnichannelCampaignAudienceReachMatrixService();
