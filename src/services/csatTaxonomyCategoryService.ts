/**
 * CSAT Feedback Driver Taxonomy Category Manager Service
 */

import { storageService } from './storageService';

export interface CSATDriverCategoryNode {
  id: string;
  categoryName: string;
  sentimentTone: 'positive' | 'neutral' | 'negative';
  impactWeight: number; // 1 to 10
  keywords: string[];
  description: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_csat_taxonomy';

export const INITIAL_CSAT_TAXONOMY: CSATDriverCategoryNode[] = [
  {
    id: 'csat-cat-1',
    categoryName: 'Shipping Speed & Delivery',
    sentimentTone: 'positive',
    impactWeight: 9,
    keywords: ['fast', 'shipping', 'delivered early', 'quick dispatch'],
    description: 'Timeliness of package dispatch and carrier delivery times.',
    isActive: true,
  },
  {
    id: 'csat-cat-2',
    categoryName: 'Product Build Quality',
    sentimentTone: 'positive',
    impactWeight: 10,
    keywords: ['quality', 'durable', 'premium material', 'exceeds expectations'],
    description: 'Physical durability, packaging condition, and product quality.',
    isActive: true,
  },
  {
    id: 'csat-cat-3',
    categoryName: 'Support Agent Response Time',
    sentimentTone: 'negative',
    impactWeight: 8,
    keywords: ['slow support', 'delayed reply', 'long wait', 'no response'],
    description: 'Customer service queue wait times and agent responsiveness.',
    isActive: true,
  },
];

export class CsatTaxonomyCategoryService {
  getAll(): CSATDriverCategoryNode[] {
    return storageService.getItem<CSATDriverCategoryNode[]>(STORAGE_KEY, INITIAL_CSAT_TAXONOMY);
  }

  createCategory(node: Omit<CSATDriverCategoryNode, 'id'>): CSATDriverCategoryNode {
    const list = this.getAll();
    const item: CSATDriverCategoryNode = {
      ...node,
      id: `csat-cat-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const csatTaxonomyCategoryService = new CsatTaxonomyCategoryService();
