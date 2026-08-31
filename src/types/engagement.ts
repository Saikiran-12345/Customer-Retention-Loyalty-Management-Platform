/**
 * Customer Engagement domain types
 */

export type TouchpointType = 
  | 'website_visit'
  | 'email_opened'
  | 'email_clicked'
  | 'purchase_completed'
  | 'feedback_submitted'
  | 'reward_redeemed'
  | 'support_call'
  | 'campaign_click';

export interface TouchpointRecord {
  id: string;
  customerId: string;
  type: TouchpointType;
  channel: string;
  details: string;
  scoreImpact: number; // e.g. +5, +10
  timestamp: string;
}

export interface EngagementScoreBreakdown {
  purchaseScore: number; // 0-30
  activityScore: number; // 0-25
  feedbackScore: number; // 0-20
  loyaltyScore: number; // 0-15
  responsivenessScore: number; // 0-10
  totalScore: number; // 0-100
  tierLabel: 'High Engagement' | 'Moderate Engagement' | 'Low Engagement' | 'Dormant';
}

export interface EngagementStatsSummary {
  averageEngagementScore: number;
  highlyEngagedCount: number;
  moderatelyEngagedCount: number;
  lowEngagedCount: number;
  dormantCount: number;
  totalTouchpointsThisMonth: number;
  topChannels: Array<{ channel: string; count: number }>;
}
