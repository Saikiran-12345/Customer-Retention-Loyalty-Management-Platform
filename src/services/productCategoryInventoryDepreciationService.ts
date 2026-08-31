/**
 * Warehouse Inventory Aging & Category Depreciation Accounting Service
 */

import { storageService } from './storageService';

export interface CategoryDepreciationItem {
  id: string;
  categoryName: string;
  stockAgingBucket: '<30 Days' | '31-90 Days' | '91-180 Days' | '>180 Days Obsolete';
  originalAssetValueUsd: number;
  depreciationAllowanceUsd: number;
  netCarryingValueUsd: number;
  writeOffRiskRating: 'Low' | 'Moderate Risk' | 'High Write-Off Risk';
}

const STORAGE_KEY = 'crm_category_depreciations';

export const INITIAL_CATEGORY_DEPRECIATIONS: CategoryDepreciationItem[] = [
  {
    id: 'depr-101',
    categoryName: 'Apparel & Fashion',
    stockAgingBucket: '31-90 Days',
    originalAssetValueUsd: 145000.0,
    depreciationAllowanceUsd: 14500.0,
    netCarryingValueUsd: 130500.0,
    writeOffRiskRating: 'Moderate Risk',
  },
  {
    id: 'depr-102',
    categoryName: 'Electronics & Audio',
    stockAgingBucket: '91-180 Days',
    originalAssetValueUsd: 280000.0,
    depreciationAllowanceUsd: 56000.0,
    netCarryingValueUsd: 224000.0,
    writeOffRiskRating: 'High Write-Off Risk',
  },
  {
    id: 'depr-103',
    categoryName: 'Home & Lifestyle',
    stockAgingBucket: '<30 Days',
    originalAssetValueUsd: 92000.0,
    depreciationAllowanceUsd: 0.0,
    netCarryingValueUsd: 92000.0,
    writeOffRiskRating: 'Low',
  },
];

export class ProductCategoryInventoryDepreciationService {
  getAll(): CategoryDepreciationItem[] {
    return storageService.getItem<CategoryDepreciationItem[]>(STORAGE_KEY, INITIAL_CATEGORY_DEPRECIATIONS);
  }
}

export const productCategoryInventoryDepreciationService = new ProductCategoryInventoryDepreciationService();
