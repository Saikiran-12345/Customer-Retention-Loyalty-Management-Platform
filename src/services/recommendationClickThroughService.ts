/**
 * Product Recommendation Click-Through Rate & Conversion Service
 */

import { storageService } from './storageService';

export interface RecommendationImpressionItem {
  id: string;
  recommendationWidgetTitle: string;
  impressionsCount: number;
  clicksCount: number;
  conversionsCount: number;
  ctrPercentage: number;
  conversionRatePct: number;
}

const STORAGE_KEY = 'crm_recom_impressions';

export const INITIAL_RECOM_IMPRESSIONS: RecommendationImpressionItem[] = [
  {
    id: 'rec-imp-1',
    recommendationWidgetTitle: 'Frequently Bought Together Cross-Sell Carousel',
    impressionsCount: 14500,
    clicksCount: 1240,
    conversionsCount: 380,
    ctrPercentage: 8.55,
    conversionRatePct: 30.65,
  },
  {
    id: 'rec-imp-2',
    recommendationWidgetTitle: 'AI Next-Best-Action Cart Upgrade Recommender',
    impressionsCount: 8900,
    clicksCount: 950,
    conversionsCount: 290,
    ctrPercentage: 10.67,
    conversionRatePct: 30.53,
  },
];

export class RecommendationClickThroughService {
  getAll(): RecommendationImpressionItem[] {
    return storageService.getItem<RecommendationImpressionItem[]>(STORAGE_KEY, INITIAL_RECOM_IMPRESSIONS);
  }
}

export const recommendationClickThroughService = new RecommendationClickThroughService();
