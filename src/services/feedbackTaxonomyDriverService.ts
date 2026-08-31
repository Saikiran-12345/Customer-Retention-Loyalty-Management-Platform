/**
 * Customer Satisfaction Feedback Taxonomy Driver Service
 */

import { storageService } from './storageService';

export interface CsatTaxonomyDriver {
  id: string;
  driverCategoryName: string; // e.g. "Order Fulfillment Speed", "Product Quality", "Support Response Time"
  csatCorrelationScore: number; // e.g. 0.88
  detractorImpactWeightPct: number;
  promoterImpactWeightPct: number;
  totalSurveyMentions: number;
}

const STORAGE_KEY = 'crm_csat_taxonomy_drivers';

export const INITIAL_TAXONOMY_DRIVERS: CsatTaxonomyDriver[] = [
  {
    id: 'drv-1',
    driverCategoryName: 'Order Shipping & Fulfillment Speed',
    csatCorrelationScore: 0.92,
    detractorImpactWeightPct: 42.0,
    promoterImpactWeightPct: 35.0,
    totalSurveyMentions: 480,
  },
  {
    id: 'drv-2',
    driverCategoryName: 'Product Material & Craftsmanship Quality',
    csatCorrelationScore: 0.86,
    detractorImpactWeightPct: 28.0,
    promoterImpactWeightPct: 48.0,
    totalSurveyMentions: 620,
  },
  {
    id: 'drv-3',
    driverCategoryName: 'Support Agent Problem Resolution Time',
    csatCorrelationScore: 0.79,
    detractorImpactWeightPct: 30.0,
    promoterImpactWeightPct: 17.0,
    totalSurveyMentions: 310,
  },
];

export class FeedbackTaxonomyDriverService {
  getAll(): CsatTaxonomyDriver[] {
    return storageService.getItem<CsatTaxonomyDriver[]>(STORAGE_KEY, INITIAL_TAXONOMY_DRIVERS);
  }
}

export const feedbackTaxonomyDriverService = new FeedbackTaxonomyDriverService();
