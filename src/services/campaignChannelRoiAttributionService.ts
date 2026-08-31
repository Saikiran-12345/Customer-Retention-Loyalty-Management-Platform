/**
 * Marketing Channel Multi-Touch ROI & Attribution Service
 */

import { storageService } from './storageService';

export interface ChannelAttributionMetric {
  id: string;
  channelName: 'Email Newsletter' | 'SMS Direct' | 'Paid Social Ads' | 'Search Engine PPC' | 'Affiliate Network';
  adBudgetSpentUsd: number;
  attributedRevenueUsd: number;
  roasMultiplier: number;
  firstTouchAttributionPct: number;
  lastTouchAttributionPct: number;
}

const STORAGE_KEY = 'crm_channel_attributions';

export const INITIAL_CHANNEL_ATTRIBUTIONS: ChannelAttributionMetric[] = [
  {
    id: 'attr-1',
    channelName: 'Email Newsletter',
    adBudgetSpentUsd: 1200.0,
    attributedRevenueUsd: 18400.0,
    roasMultiplier: 15.3,
    firstTouchAttributionPct: 35.0,
    lastTouchAttributionPct: 52.0,
  },
  {
    id: 'attr-2',
    channelName: 'Paid Social Ads',
    adBudgetSpentUsd: 4500.0,
    attributedRevenueUsd: 24500.0,
    roasMultiplier: 5.4,
    firstTouchAttributionPct: 48.0,
    lastTouchAttributionPct: 22.0,
  },
  {
    id: 'attr-3',
    channelName: 'SMS Direct',
    adBudgetSpentUsd: 850.0,
    attributedRevenueUsd: 12400.0,
    roasMultiplier: 14.5,
    firstTouchAttributionPct: 17.0,
    lastTouchAttributionPct: 26.0,
  },
];

export class CampaignChannelRoiAttributionService {
  getAll(): ChannelAttributionMetric[] {
    return storageService.getItem<ChannelAttributionMetric[]>(STORAGE_KEY, INITIAL_CHANNEL_ATTRIBUTIONS);
  }
}

export const campaignChannelRoiAttributionService = new CampaignChannelRoiAttributionService();
