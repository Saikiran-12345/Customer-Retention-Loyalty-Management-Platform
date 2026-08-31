/**
 * Marketing Campaign Audience Behavioral Vector Service
 */

import { storageService } from './storageService';

export interface BehavioralSegmentItem {
  id: string;
  segmentTitle: string;
  behavioralCategory: 'high_frequency_buyers' | 'discount_seekers' | 'weekend_shoppers' | 'brand_advocates';
  memberCount: number;
  avgConversionRatePct: number;
  topPerformingChannel: string;
}

const STORAGE_KEY = 'crm_behavioral_segments';

export const INITIAL_BEHAVIORAL_SEGMENTS: BehavioralSegmentItem[] = [
  {
    id: 'beh-1',
    segmentTitle: 'High-Frequency Impulse Buyers (3+ orders/mo)',
    behavioralCategory: 'high_frequency_buyers',
    memberCount: 420,
    avgConversionRatePct: 14.2,
    topPerformingChannel: 'Push Notification',
  },
  {
    id: 'beh-2',
    segmentTitle: 'Flash Sale Discount Seekers',
    behavioralCategory: 'discount_seekers',
    memberCount: 890,
    avgConversionRatePct: 9.8,
    topPerformingChannel: 'SMS Broadcast',
  },
];

export class CampaignBehavioralSegmentationService {
  getAll(): BehavioralSegmentItem[] {
    return storageService.getItem<BehavioralSegmentItem[]>(STORAGE_KEY, INITIAL_BEHAVIORAL_SEGMENTS);
  }
}

export const campaignBehavioralSegmentationService = new CampaignBehavioralSegmentationService();
