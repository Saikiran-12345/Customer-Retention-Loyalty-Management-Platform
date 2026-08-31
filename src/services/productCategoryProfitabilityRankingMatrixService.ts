/**
 * Category Net Profitability Ranking Matrix Service
 */

import { storageService } from './storageService';

export interface CategoryProfitRankingRecord {
  id: string;
  rankIndex: number;
  categoryName: string;
  grossRevenueUsd: number;
  netMarginProfitUsd: number;
  netMarginPct: number;
  performanceGrade: 'A+' | 'A' | 'B' | 'C';
}

const STORAGE_KEY = 'crm_category_profit_ranking_records';

export const INITIAL_PROFIT_RANKING_RECORDS: CategoryProfitRankingRecord[] = [
  {
    id: 'rnk-1',
    rankIndex: 1,
    categoryName: 'Apparel & Fashion',
    grossRevenueUsd: 145000.0,
    netMarginProfitUsd: 97000.0,
    netMarginPct: 66.89,
    performanceGrade: 'A+',
  },
  {
    id: 'rnk-2',
    rankIndex: 2,
    categoryName: 'Electronics & Audio',
    grossRevenueUsd: 280000.0,
    netMarginProfitUsd: 126000.0,
    netMarginPct: 45.0,
    performanceGrade: 'A',
  },
];

export class ProductCategoryProfitabilityRankingMatrixService {
  getAll(): CategoryProfitRankingRecord[] {
    return storageService.getItem<CategoryProfitRankingRecord[]>(STORAGE_KEY, INITIAL_PROFIT_RANKING_RECORDS);
  }
}

export const productCategoryProfitabilityRankingMatrixService = new ProductCategoryProfitabilityRankingMatrixService();
