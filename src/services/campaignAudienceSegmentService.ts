/**
 * Marketing Campaign Target Audience Segment Service
 */

import { storageService } from './storageService';

export interface CampaignAudienceSegment {
  id: string;
  segmentName: string;
  description: string;
  includedTierList: string[];
  minSpendThreshold: number;
  maxChurnRiskScore: number;
  estimatedAudienceSize: number;
  isExclusionSegment: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_campaign_audiences';

export const INITIAL_AUDIENCES: CampaignAudienceSegment[] = [
  {
    id: 'aud-1',
    segmentName: 'VIP High Value Spenders (Gold+)',
    description: 'Gold, Platinum, and Diamond tier members with over $1,500 total spend.',
    includedTierList: ['Gold', 'Platinum', 'Diamond'],
    minSpendThreshold: 1500,
    maxChurnRiskScore: 40,
    estimatedAudienceSize: 340,
    isExclusionSegment: false,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'aud-2',
    segmentName: 'At-Risk Inactive Members Exclusion Group',
    description: 'Members with churn risk score above 75 (excluded from high-cost promos).',
    includedTierList: ['Bronze', 'Silver'],
    minSpendThreshold: 0,
    maxChurnRiskScore: 100,
    estimatedAudienceSize: 120,
    isExclusionSegment: true,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CampaignAudienceSegmentService {
  getAll(): CampaignAudienceSegment[] {
    return storageService.getItem<CampaignAudienceSegment[]>(STORAGE_KEY, INITIAL_AUDIENCES);
  }

  createAudience(data: Omit<CampaignAudienceSegment, 'id' | 'createdAt'>): CampaignAudienceSegment {
    const list = this.getAll();
    const aud: CampaignAudienceSegment = {
      ...data,
      id: `aud-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(aud);
    storageService.setItem(STORAGE_KEY, list);
    return aud;
  }
}

export const campaignAudienceSegmentService = new CampaignAudienceSegmentService();
