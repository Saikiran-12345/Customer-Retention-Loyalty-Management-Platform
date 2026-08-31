/**
 * Product Catalog Category Profitability Ledger Service
 */

import { storageService } from './storageService';

export interface CategoryProfitabilityLedgerRecord {
  id: string;
  categoryName: string;
  totalGrossRevenueUsd: number;
  totalCogsDeductionUsd: number;
  netMarginProfitUsd: number;
  netMarginPct: number;
}

const STORAGE_KEY = 'crm_category_profitability_ledger_records';

export const INITIAL_CATEGORY_PROFITABILITY_LEDGER_RECORDS: CategoryProfitabilityLedgerRecord[] = [
  {
    id: 'cat-prof-1',
    categoryName: 'Apparel & Fashion',
    totalGrossRevenueUsd: 145000.0,
    totalCogsDeductionUsd: 48000.0,
    netMarginProfitUsd: 97000.0,
    netMarginPct: 66.89,
  },
  {
    id: 'cat-prof-2',
    categoryName: 'Electronics & Audio',
    totalGrossRevenueUsd: 280000.0,
    totalCogsDeductionUsd: 154000.0,
    netMarginProfitUsd: 126000.0,
    netMarginPct: 45.0,
  },
];

export class ProductCategoryProfitabilityLedgerService {
  getAll(): CategoryProfitabilityLedgerRecord[] {
    return storageService.getItem<CategoryProfitabilityLedgerRecord[]>(STORAGE_KEY, INITIAL_CATEGORY_PROFITABILITY_LEDGER_RECORDS);
  }
}

export const productCategoryProfitabilityLedgerService = new ProductCategoryProfitabilityLedgerService();
