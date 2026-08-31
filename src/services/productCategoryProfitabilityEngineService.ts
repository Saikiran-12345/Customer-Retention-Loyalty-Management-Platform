/**
 * Category Net Profit Margin Contribution Engine Service
 */

import { storageService } from './storageService';

export interface CategoryContributionItem {
  id: string;
  categoryName: string;
  revenueContributionPct: number; // e.g. 45%
  profitContributionPct: number; // e.g. 52%
  overallCategoryGrade: 'A+' | 'A' | 'B' | 'C';
}

const STORAGE_KEY = 'crm_category_contributions';

export const INITIAL_CATEGORY_CONTRIBUTIONS: CategoryContributionItem[] = [
  {
    id: 'cnt-1',
    categoryName: 'Apparel & Fashion',
    revenueContributionPct: 42.5,
    profitContributionPct: 54.0,
    overallCategoryGrade: 'A+',
  },
  {
    id: 'cnt-2',
    categoryName: 'Electronics & Audio',
    revenueContributionPct: 38.0,
    profitContributionPct: 32.5,
    overallCategoryGrade: 'A',
  },
];

export class ProductCategoryProfitabilityEngineService {
  getAll(): CategoryContributionItem[] {
    return storageService.getItem<CategoryContributionItem[]>(STORAGE_KEY, INITIAL_CATEGORY_CONTRIBUTIONS);
  }
}

export const productCategoryProfitabilityEngineService = new ProductCategoryProfitabilityEngineService();
