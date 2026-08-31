/**
 * Supplier Lead Time Safety Buffer Optimization Service
 */

import { storageService } from './storageService';

export interface LeadTimeOptimizationItem {
  id: string;
  categoryName: string;
  recommendedSafetyStockUnits: number;
  bufferDaysAdded: number;
  stockoutPreventionRatePct: number;
}

const STORAGE_KEY = 'crm_lead_time_optimizations';

export const INITIAL_LEAD_TIME_OPTIMIZATIONS: LeadTimeOptimizationItem[] = [
  {
    id: 'lt-opt-1',
    categoryName: 'Apparel & Fashion',
    recommendedSafetyStockUnits: 180,
    bufferDaysAdded: 3,
    stockoutPreventionRatePct: 98.5,
  },
  {
    id: 'lt-opt-2',
    categoryName: 'Electronics & Audio',
    recommendedSafetyStockUnits: 110,
    bufferDaysAdded: 5,
    stockoutPreventionRatePct: 99.2,
  },
];

export class ProductCategoryLeadTimeOptimizationService {
  getAll(): LeadTimeOptimizationItem[] {
    return storageService.getItem<LeadTimeOptimizationItem[]>(STORAGE_KEY, INITIAL_LEAD_TIME_OPTIMIZATIONS);
  }
}

export const productCategoryLeadTimeOptimizationService = new ProductCategoryLeadTimeOptimizationService();
