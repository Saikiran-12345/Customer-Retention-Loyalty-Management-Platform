/**
 * Campaign Audience Interaction & Engagement Rate Audit Service
 */

import { storageService } from './storageService';

export interface ChannelEngagementMetric {
  id: string;
  channelType: 'Email Newsletter' | 'SMS Direct Message' | 'Push Notification' | 'In-App Carousel';
  totalDeliveredCount: number;
  openOrViewRatePct: number;
  clickThroughRatePct: number;
  unsubscribeOrOptOutRatePct: number;
  engagementQualityScore: 'High Engagement' | 'Moderate' | 'Low Interaction';
}

const STORAGE_KEY = 'crm_channel_engagements';

export const INITIAL_CHANNEL_ENGAGEMENTS: ChannelEngagementMetric[] = [
  {
    id: 'eng-1',
    channelType: 'Email Newsletter',
    totalDeliveredCount: 45000,
    openOrViewRatePct: 42.5,
    clickThroughRatePct: 8.2,
    unsubscribeOrOptOutRatePct: 0.12,
    engagementQualityScore: 'High Engagement',
  },
  {
    id: 'eng-2',
    channelType: 'SMS Direct Message',
    totalDeliveredCount: 12500,
    openOrViewRatePct: 94.0,
    clickThroughRatePct: 18.5,
    unsubscribeOrOptOutRatePct: 0.45,
    engagementQualityScore: 'High Engagement',
  },
];

export class CampaignEngagementRateAuditService {
  getAll(): ChannelEngagementMetric[] {
    return storageService.getItem<ChannelEngagementMetric[]>(STORAGE_KEY, INITIAL_CHANNEL_ENGAGEMENTS);
  }
}

export const campaignEngagementRateAuditService = new CampaignEngagementRateAuditService();
