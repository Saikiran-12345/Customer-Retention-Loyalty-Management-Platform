/**
 * Product Category Net Margin & Profitability Ranking Service
 */

import { storageService } from './storageService';

export interface CategoryProfitabilityRank {
  id: string;
  rankPosition: number;
  categoryName: string;
  grossRevenueUsd: number;
  cogsCostUsd: number;
  netProfitMarginUsd: number; // Gross - COGS
  netProfitMarginPct: number;
}

const STORAGE_KEY = 'crm_category_profitability_ranks';

export const INITIAL_PROFITABILITY_RANKS: CategoryProfitabilityRank[] = [
  {
    id: 'rnk-1',
    rankPosition: 1,
    categoryName: 'Apparel & Fashion',
    grossRevenueUsd: 145000.0,
    cogsCostUsd: 48000.0,
    netProfitMarginUsd: 97000.0,
    netProfitMarginPct: 66.89,
  },
  {
    id: 'rnk-2',
    rankPosition: 2,
    categoryName: 'Electronics & Audio',
    grossRevenueUsd: 280000.0,
    cogsCostUsd: 154000.0,
    netProfitMarginUsd: 126000.0,
    netProfitMarginPct: 45.0,
  },
];

export class ProductCategoryProfitabilityRankingService {
  getAll(): CategoryProfitabilityRank[] {
    return storageService.getItem<CategoryProfitabilityRank[]>(STORAGE_KEY, INITIAL_PROFITABILITY_RANKS);
  }
}

export const productCategoryProfitabilityRankingService = new ProductCategoryProfitabilityRankingService();
