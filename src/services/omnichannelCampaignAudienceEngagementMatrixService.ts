/**
 * Omnichannel Audience Engagement Velocity & Response Matrix Service
 */

import { storageService } from './storageService';

export interface CampaignEngagementMatrixRecord {
  id: string;
  campaignTitle: string;
  channelType: 'EMAIL' | 'SMS' | 'PUSH' | 'IN_APP';
  deliveredVolume: number;
  openRatePct: number;
  clickThroughRatePct: number;
  attributedSalesUsd: number;
}

const STORAGE_KEY = 'crm_campaign_engagement_matrix_records';

export const INITIAL_ENGAGEMENT_MATRIX_RECORDS: CampaignEngagementMatrixRecord[] = [
  {
    id: 'cmp-eng-1',
    campaignTitle: 'Black Friday VIP Preview Email',
    channelType: 'EMAIL',
    deliveredVolume: 14500,
    openRatePct: 48.5,
    clickThroughRatePct: 12.4,
    attributedSalesUsd: 124000.0,
  },
  {
    id: 'cmp-eng-2',
    campaignTitle: 'Weekend Double Points SMS Text',
    channelType: 'SMS',
    deliveredVolume: 8900,
    openRatePct: 94.2,
    clickThroughRatePct: 22.1,
    attributedSalesUsd: 85000.0,
  },
];

export class OmnichannelCampaignAudienceEngagementMatrixService {
  getAll(): CampaignEngagementMatrixRecord[] {
    return storageService.getItem<CampaignEngagementMatrixRecord[]>(STORAGE_KEY, INITIAL_ENGAGEMENT_MATRIX_RECORDS);
  }
}

export const omnichannelCampaignAudienceEngagementMatrixService = new OmnichannelCampaignAudienceEngagementMatrixService();
