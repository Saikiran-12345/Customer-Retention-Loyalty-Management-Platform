/**
 * Warehouse Inventory Gross Asset Valuation Ledger Service
 */

import { storageService } from './storageService';

export interface StockValuationLedgerRecord {
  id: string;
  categoryName: string;
  totalWarehouseUnits: number;
  grossStockValuationUsd: number;
  depreciatedStockValuationUsd: number;
  obsoleteStockRiskPct: number;
}

const STORAGE_KEY = 'crm_stock_valuation_ledger_records';

export const INITIAL_STOCK_VALUATION_LEDGER_RECORDS: StockValuationLedgerRecord[] = [
  {
    id: 'val-ldg-1',
    categoryName: 'Apparel & Fashion',
    totalWarehouseUnits: 14500,
    grossStockValuationUsd: 480000.0,
    depreciatedStockValuationUsd: 432000.0,
    obsoleteStockRiskPct: 10.0,
  },
  {
    id: 'val-ldg-2',
    categoryName: 'Electronics & Audio',
    totalWarehouseUnits: 8900,
    grossStockValuationUsd: 1250000.0,
    depreciatedStockValuationUsd: 1187500.0,
    obsoleteStockRiskPct: 5.0,
  },
];

export class ProductCategoryStockValuationLedgerService {
  getAll(): StockValuationLedgerRecord[] {
    return storageService.getItem<StockValuationLedgerRecord[]>(STORAGE_KEY, INITIAL_STOCK_VALUATION_LEDGER_RECORDS);
  }
}

export const productCategoryStockValuationLedgerService = new ProductCategoryStockValuationLedgerService();
