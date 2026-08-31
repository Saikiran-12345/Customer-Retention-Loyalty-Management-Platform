/**
 * Category Purchase Order Velocity & Reorder Registry Service
 */

import { storageService } from './storageService';

export interface CategoryRestockVelocityRecord {
  id: string;
  categoryName: string;
  annualReordersCount: number;
  avgPurchaseOrderValueUsd: number;
  velocityStatus: 'optimal_velocity' | 'frequent_reorders';
}

const STORAGE_KEY = 'crm_category_restock_velocity_records';

export const INITIAL_RESTOCK_VELOCITY_RECORDS: CategoryRestockVelocityRecord[] = [
  {
    id: 'rstk-vel-1',
    categoryName: 'Apparel & Fashion',
    annualReordersCount: 12,
    avgPurchaseOrderValueUsd: 35000.0,
    velocityStatus: 'optimal_velocity',
  },
  {
    id: 'rstk-vel-2',
    categoryName: 'Electronics & Audio',
    annualReordersCount: 8,
    avgPurchaseOrderValueUsd: 85000.0,
    velocityStatus: 'optimal_velocity',
  },
];

export class ProductCategoryRestockVelocityRegistryService {
  getAll(): CategoryRestockVelocityRecord[] {
    return storageService.getItem<CategoryRestockVelocityRecord[]>(STORAGE_KEY, INITIAL_RESTOCK_VELOCITY_RECORDS);
  }
}

export const productCategoryRestockVelocityRegistryService = new ProductCategoryRestockVelocityRegistryService();
