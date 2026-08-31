/**
 * Customer Feedback and NPS domain types
 */

export type FeedbackCategory = 
  | 'product_quality'
  | 'customer_service'
  | 'loyalty_program'
  | 'pricing'
  | 'delivery'
  | 'website_ux'
  | 'general';

export type FeedbackStatus = 'new' | 'under_review' | 'resolved' | 'dismissed';

export type SentimentType = 'positive' | 'neutral' | 'negative';

export interface CustomerFeedback {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  rating: number; // 1 to 5
  npsScore?: number; // 0 to 10
  category: FeedbackCategory;
  sentiment: SentimentType;
  comments: string;
  status: FeedbackStatus;
  responseNote?: string;
  assignedTo?: string;
  createdAt: string;
  resolvedAt?: string | null;
}

export interface FeedbackFilterState {
  searchQuery: string;
  rating?: number | 'all';
  category: FeedbackCategory | 'all';
  sentiment: SentimentType | 'all';
  status: FeedbackStatus | 'all';
  startDate?: string;
  endDate?: string;
}

export interface NPSBreakdown {
  promotersCount: number;
  passivesCount: number;
  detractorsCount: number;
  npsScore: number; // -100 to +100
}

export interface FeedbackSummaryStats {
  totalFeedbackCount: number;
  averageRating: number;
  nps: NPSBreakdown;
  statusDistribution: Record<FeedbackStatus, number>;
  categoryDistribution: Record<FeedbackCategory, number>;
  sentimentDistribution: Record<SentimentType, number>;
}
