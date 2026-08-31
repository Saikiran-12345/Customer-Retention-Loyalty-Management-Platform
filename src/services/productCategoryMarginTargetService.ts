/**
 * Product Category Profit Margin Benchmark Target Service
 */

import { storageService } from './storageService';

export interface CategoryMarginTargetItem {
  id: string;
  categoryName: string;
  targetGrossMarginPct: number; // e.g. 65%
  actualGrossMarginPct: number; // e.g. 66.8%
  variancePct: number;
  status: 'exceeding_target' | 'on_target' | 'below_target';
}

const STORAGE_KEY = 'crm_category_margin_targets';

export const INITIAL_MARGIN_TARGETS: CategoryMarginTargetItem[] = [
  {
    id: 'tgt-1',
    categoryName: 'Apparel & Fashion',
    targetGrossMarginPct: 65.0,
    actualGrossMarginPct: 66.8,
    variancePct: 1.8,
    status: 'exceeding_target',
  },
  {
    id: 'tgt-2',
    categoryName: 'Electronics & Audio',
    targetGrossMarginPct: 45.0,
    actualGrossMarginPct: 40.0,
    variancePct: -5.0,
    status: 'below_target',
  },
];

export class ProductCategoryMarginTargetService {
  getAll(): CategoryMarginTargetItem[] {
    return storageService.getItem<CategoryMarginTargetItem[]>(STORAGE_KEY, INITIAL_MARGIN_TARGETS);
  }
}

export const productCategoryMarginTargetService = new ProductCategoryMarginTargetService();
