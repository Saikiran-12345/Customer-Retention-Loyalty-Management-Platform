/**
 * Product Category Profit Margin & COGS Service
 */

import { storageService } from './storageService';

export interface CategoryMarginMetric {
  id: string;
  categoryName: string;
  totalGrossRevenueUsd: number;
  totalCogsUsd: number;
  grossMarginPct: number;
  topProfitableSku: string;
}

const STORAGE_KEY = 'crm_category_margins';

export const INITIAL_CATEGORY_MARGINS: CategoryMarginMetric[] = [
  {
    id: 'margin-1',
    categoryName: 'Apparel & Fashion',
    totalGrossRevenueUsd: 145000.0,
    totalCogsUsd: 48000.0,
    grossMarginPct: 66.8,
    topProfitableSku: 'SKU-LEATHER-BAG-02',
  },
  {
    id: 'margin-2',
    categoryName: 'Electronics & Audio',
    totalGrossRevenueUsd: 280000.0,
    totalCogsUsd: 168000.0,
    grossMarginPct: 40.0,
    topProfitableSku: 'SKU-HEADPHONE-01',
  },
  {
    id: 'margin-3',
    categoryName: 'Home & Lifestyle',
    totalGrossRevenueUsd: 92000.0,
    totalCogsUsd: 34000.0,
    grossMarginPct: 63.0,
    topProfitableSku: 'SKU-HOME-ACC-05',
  },
];

export class ProductCategoryMarginService {
  getAll(): CategoryMarginMetric[] {
    return storageService.getItem<CategoryMarginMetric[]>(STORAGE_KEY, INITIAL_CATEGORY_MARGINS);
  }
}

export const productCategoryMarginService = new ProductCategoryMarginService();
