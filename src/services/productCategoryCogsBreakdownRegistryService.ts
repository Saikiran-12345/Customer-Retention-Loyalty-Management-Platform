/**
 * Product Catalog Category COGS Expense Breakdown Service
 */

import { storageService } from './storageService';

export interface CategoryCogsBreakdownItem {
  id: string;
  categoryName: string;
  manufacturingCostUsd: number;
  freightShippingCostUsd: number;
  packagingCostUsd: number;
  totalCogsUsd: number;
  realizedGrossMarginPct: number;
}

const STORAGE_KEY = 'crm_category_cogs_breakdowns';

export const INITIAL_CATEGORY_COGS_BREAKDOWNS: CategoryCogsBreakdownItem[] = [
  {
    id: 'cogs-bd-1',
    categoryName: 'Apparel & Fashion',
    manufacturingCostUsd: 32000.0,
    freightShippingCostUsd: 12000.0,
    packagingCostUsd: 4000.0,
    totalCogsUsd: 48000.0,
    realizedGrossMarginPct: 66.89,
  },
  {
    id: 'cogs-bd-2',
    categoryName: 'Electronics & Audio',
    manufacturingCostUsd: 110000.0,
    freightShippingCostUsd: 35000.0,
    packagingCostUsd: 9000.0,
    totalCogsUsd: 154000.0,
    realizedGrossMarginPct: 45.0,
  },
];

export class ProductCategoryCogsBreakdownRegistryService {
  getAll(): CategoryCogsBreakdownItem[] {
    return storageService.getItem<CategoryCogsBreakdownItem[]>(STORAGE_KEY, INITIAL_CATEGORY_COGS_BREAKDOWNS);
  }
}

export const productCategoryCogsBreakdownRegistryService = new ProductCategoryCogsBreakdownRegistryService();
