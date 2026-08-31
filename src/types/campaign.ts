/**
 * Campaign domain types
 */

export type CampaignStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'completed' | 'cancelled';

export type CampaignType = 're_engagement' | 'loyalty_promotion' | 'vip_reward' | 'win_back' | 'seasonal' | 'product_announcement';

export interface Campaign {
  id: string;
  name: string;
  code: string;
  description: string;
  type: CampaignType;
  status: CampaignStatus;
  targetSegment: string;
  startDate: string;
  endDate: string;
  budget: number;
  bonusPointsOffer?: number;
  discountPercentageOffer?: number;
  targetAudienceCount: number;
  reachedAudienceCount: number;
  conversionCount: number;
  conversionRate: number; // percentage
  totalRevenueGenerated: number;
  roi: number; // percentage
  createdBy: string;
  createdAt: string;
}

export interface CampaignFilterState {
  searchQuery: string;
  status: CampaignStatus | 'all';
  type: CampaignType | 'all';
  targetSegment?: string;
}
