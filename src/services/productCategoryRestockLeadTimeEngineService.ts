/**
 * Category Supplier Lead Time & Safety Stock Optimizer Engine Service
 */

import { storageService } from './storageService';

export interface LeadTimeEngineRecord {
  id: string;
  categoryName: string;
  supplierLeadTimeDays: number;
  safetyStockBufferUnits: number;
  reorderPointThresholdUnits: number;
  stockoutRiskRating: 'Optimal Stock Safety' | 'Reorder Warning' | 'Stockout Risk';
}

const STORAGE_KEY = 'crm_lead_time_engine_records';

export const INITIAL_LEAD_TIME_ENGINE_RECORDS: LeadTimeEngineRecord[] = [
  {
    id: 'lt-eng-1',
    categoryName: 'Apparel & Fashion',
    supplierLeadTimeDays: 14,
    safetyStockBufferUnits: 2500,
    reorderPointThresholdUnits: 4500,
    stockoutRiskRating: 'Optimal Stock Safety',
  },
  {
    id: 'lt-eng-2',
    categoryName: 'Electronics & Audio',
    supplierLeadTimeDays: 28,
    safetyStockBufferUnits: 1200,
    reorderPointThresholdUnits: 3200,
    stockoutRiskRating: 'Optimal Stock Safety',
  },
];

export class ProductCategoryRestockLeadTimeEngineService {
  getAll(): LeadTimeEngineRecord[] {
    return storageService.getItem<LeadTimeEngineRecord[]>(STORAGE_KEY, INITIAL_LEAD_TIME_ENGINE_RECORDS);
  }
}

export const productCategoryRestockLeadTimeEngineService = new ProductCategoryRestockLeadTimeEngineService();
