/**
 * Category Stock Reorder Frequency & Purchase Order Velocity Service
 */

import { storageService } from './storageService';

export interface CategoryReorderVelocityItem {
  id: string;
  categoryName: string;
  reorderOrdersPerYear: number; // e.g. 12 orders/yr
  avgPurchaseOrderValueUsd: number;
  warehouseStockoutIncidentsCount: number;
  velocityRating: 'Optimal Velocity' | 'Frequent Small Orders' | 'Overstocked';
}

const STORAGE_KEY = 'crm_reorder_velocities';

export const INITIAL_REORDER_VELOCITIES: CategoryReorderVelocityItem[] = [
  {
    id: 'vel-cat-1',
    categoryName: 'Apparel & Fashion',
    reorderOrdersPerYear: 12,
    avgPurchaseOrderValueUsd: 35000.0,
    warehouseStockoutIncidentsCount: 1,
    velocityRating: 'Optimal Velocity',
  },
  {
    id: 'vel-cat-2',
    categoryName: 'Electronics & Audio',
    reorderOrdersPerYear: 8,
    avgPurchaseOrderValueUsd: 85000.0,
    warehouseStockoutIncidentsCount: 0,
    velocityRating: 'Optimal Velocity',
  },
];

export class ProductCategoryStockReorderVelocityService {
  getAll(): CategoryReorderVelocityItem[] {
    return storageService.getItem<CategoryReorderVelocityItem[]>(STORAGE_KEY, INITIAL_REORDER_VELOCITIES);
  }
}

export const productCategoryStockReorderVelocityService = new ProductCategoryStockReorderVelocityService();
