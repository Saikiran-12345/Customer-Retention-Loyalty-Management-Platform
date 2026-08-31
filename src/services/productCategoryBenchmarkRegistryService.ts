/**
 * Catalog Category Gross Margin Industry Benchmark Registry Service
 */

import { storageService } from './storageService';

export interface CategoryBenchmarkRegistryRecord {
  id: string;
  categoryName: string;
  industryBenchmarkMarginPct: number;
  realizedGrossMarginPct: number;
  varianceOutperformancePct: number;
  benchmarkGrade: 'Exceeding' | 'At Benchmark' | 'Underperforming';
}

const STORAGE_KEY = 'crm_category_benchmark_registry_records';

export const INITIAL_BENCHMARK_REGISTRY_RECORDS: CategoryBenchmarkRegistryRecord[] = [
  {
    id: 'bnch-reg-1',
    categoryName: 'Apparel & Fashion',
    industryBenchmarkMarginPct: 50.0,
    realizedGrossMarginPct: 66.8,
    varianceOutperformancePct: 16.8,
    benchmarkGrade: 'Exceeding',
  },
  {
    id: 'bnch-reg-2',
    categoryName: 'Electronics & Audio',
    industryBenchmarkMarginPct: 35.0,
    realizedGrossMarginPct: 45.0,
    varianceOutperformancePct: 10.0,
    benchmarkGrade: 'Exceeding',
  },
];

export class ProductCategoryBenchmarkRegistryService {
  getAll(): CategoryBenchmarkRegistryRecord[] {
    return storageService.getItem<CategoryBenchmarkRegistryRecord[]>(STORAGE_KEY, INITIAL_BENCHMARK_REGISTRY_RECORDS);
  }
}

export const productCategoryBenchmarkRegistryService = new ProductCategoryBenchmarkRegistryService();
