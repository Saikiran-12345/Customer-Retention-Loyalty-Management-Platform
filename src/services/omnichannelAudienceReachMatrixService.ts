/**
 * Campaign Audience Reach & Impression Distribution Matrix Service
 */

import { storageService } from './storageService';

export interface AudienceReachRecord {
  id: string;
  campaignTitle: string;
  targetAudienceSegment: string;
  audienceReachedCount: number;
  engagementOpenRatePct: number;
  attributedSalesUsd: number;
}

const STORAGE_KEY = 'crm_audience_reach_records';

export const INITIAL_AUDIENCE_REACH_RECORDS: AudienceReachRecord[] = [
  {
    id: 'aud-rch-1',
    campaignTitle: 'Black Friday VIP Preview Drip',
    targetAudienceSegment: 'VIP Platinum & Diamond',
    audienceReachedCount: 14500,
    engagementOpenRatePct: 48.5,
    attributedSalesUsd: 124000.0,
  },
  {
    id: 'aud-rch-2',
    campaignTitle: 'Weekend Double Points SMS Text',
    targetAudienceSegment: 'All Active Members',
    audienceReachedCount: 8900,
    engagementOpenRatePct: 94.2,
    attributedSalesUsd: 85000.0,
  },
];

export class OmnichannelAudienceReachMatrixService {
  getAll(): AudienceReachRecord[] {
    return storageService.getItem<AudienceReachRecord[]>(STORAGE_KEY, INITIAL_AUDIENCE_REACH_RECORDS);
  }
}

export const omnichannelAudienceReachMatrixService = new OmnichannelAudienceReachMatrixService();
