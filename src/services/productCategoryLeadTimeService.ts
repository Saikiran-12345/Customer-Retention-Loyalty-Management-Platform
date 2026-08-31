/**
 * Product Category Supplier Lead Time & Stock Reorder Service
 */

import { storageService } from './storageService';

export interface CategoryLeadTimeItem {
  id: string;
  categoryName: string;
  primarySupplierName: string;
  averageLeadTimeDays: number;
  safetyStockBufferUnits: number;
  reorderCycleFrequencyDays: number;
}

const STORAGE_KEY = 'crm_category_lead_times';

export const INITIAL_LEAD_TIMES: CategoryLeadTimeItem[] = [
  {
    id: 'lead-cat-1',
    categoryName: 'Apparel & Fashion',
    primarySupplierName: 'Milano Textile Logistics',
    averageLeadTimeDays: 12,
    safetyStockBufferUnits: 150,
    reorderCycleFrequencyDays: 30,
  },
  {
    id: 'lead-cat-2',
    categoryName: 'Electronics & Audio',
    primarySupplierName: 'Shenzhen Microtech Ltd',
    averageLeadTimeDays: 18,
    safetyStockBufferUnits: 80,
    reorderCycleFrequencyDays: 45,
  },
];

export class ProductCategoryLeadTimeService {
  getAll(): CategoryLeadTimeItem[] {
    return storageService.getItem<CategoryLeadTimeItem[]>(STORAGE_KEY, INITIAL_LEAD_TIMES);
  }
}

export const productCategoryLeadTimeService = new ProductCategoryLeadTimeService();
