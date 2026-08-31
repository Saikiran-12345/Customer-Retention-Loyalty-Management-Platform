/**
 * Customer Feedback Categorization Tag Taxonomy Service
 */

import { storageService } from './storageService';

export interface TaxonomyTagItem {
  id: string;
  tagName: string;
  departmentCategory: 'product_quality' | 'shipping_logistics' | 'customer_support' | 'pricing_billing';
  taggedFeedbackCount: number;
  avgSentimentScore: number;
}

const STORAGE_KEY = 'crm_tag_taxonomies';

export const INITIAL_TAXONOMY_TAGS: TaxonomyTagItem[] = [
  {
    id: 'tag-tax-1',
    tagName: 'Freight Box Damage',
    departmentCategory: 'shipping_logistics',
    taggedFeedbackCount: 65,
    avgSentimentScore: 2.1,
  },
  {
    id: 'tag-tax-2',
    tagName: 'Friendly Support Desk Agent',
    departmentCategory: 'customer_support',
    taggedFeedbackCount: 210,
    avgSentimentScore: 4.8,
  },
];

export class FeedbackTagTaxonomyService {
  getAll(): TaxonomyTagItem[] {
    return storageService.getItem<TaxonomyTagItem[]>(STORAGE_KEY, INITIAL_TAXONOMY_TAGS);
  }
}

export const feedbackTagTaxonomyService = new FeedbackTagTaxonomyService();
