/**
 * Category Gross Margin & Profitability Benchmark Service
 */

import { storageService } from './storageService';

export interface CategoryBenchmarkItem {
  id: string;
  categoryName: string;
  industryBenchmarkMarginPct: number; // e.g. 50%
  realizedGrossMarginPct: number; // e.g. 66.8%
  outperformancePct: number; // Realized - Benchmark
  benchmarkRating: 'Exceeding Benchmark' | 'At Benchmark' | 'Underperforming';
}

const STORAGE_KEY = 'crm_category_benchmarks';

export const INITIAL_CATEGORY_BENCHMARKS: CategoryBenchmarkItem[] = [
  {
    id: 'bnch-cat-1',
    categoryName: 'Apparel & Fashion',
    industryBenchmarkMarginPct: 50.0,
    realizedGrossMarginPct: 66.8,
    outperformancePct: 16.8,
    benchmarkRating: 'Exceeding Benchmark',
  },
  {
    id: 'bnch-cat-2',
    categoryName: 'Electronics & Audio',
    industryBenchmarkMarginPct: 35.0,
    realizedGrossMarginPct: 45.0,
    outperformancePct: 10.0,
    benchmarkRating: 'Exceeding Benchmark',
  },
];

export class ProductCategoryProfitabilityBenchmarkService {
  getAll(): CategoryBenchmarkItem[] {
    return storageService.getItem<CategoryBenchmarkItem[]>(STORAGE_KEY, INITIAL_CATEGORY_BENCHMARKS);
  }
}

export const productCategoryProfitabilityBenchmarkService = new ProductCategoryProfitabilityBenchmarkService();
