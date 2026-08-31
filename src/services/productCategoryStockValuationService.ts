/**
 * Warehouse Inventory Valuation & Stock Depreciation Service
 */

import { storageService } from './storageService';

export interface StockValuationItem {
  id: string;
  categoryName: string;
  totalWarehouseUnits: number;
  grossStockValuationUsd: number;
  depreciatedStockValuationUsd: number; // Accounting inventory value
  obsoleteStockRiskPct: number;
}

const STORAGE_KEY = 'crm_stock_valuations';

export const INITIAL_STOCK_VALUATIONS: StockValuationItem[] = [
  {
    id: 'val-1',
    categoryName: 'Apparel & Fashion',
    totalWarehouseUnits: 14500,
    grossStockValuationUsd: 480000.0,
    depreciatedStockValuationUsd: 432000.0,
    obsoleteStockRiskPct: 10.0,
  },
  {
    id: 'val-2',
    categoryName: 'Electronics & Audio',
    totalWarehouseUnits: 8900,
    grossStockValuationUsd: 1250000.0,
    depreciatedStockValuationUsd: 1187500.0,
    obsoleteStockRiskPct: 5.0,
  },
];

export class ProductCategoryStockValuationService {
  getAll(): StockValuationItem[] {
    return storageService.getItem<StockValuationItem[]>(STORAGE_KEY, INITIAL_STOCK_VALUATIONS);
  }
}

export const productCategoryStockValuationService = new ProductCategoryStockValuationService();
