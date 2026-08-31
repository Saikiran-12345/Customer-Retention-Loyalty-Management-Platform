import { describe, it, expect } from 'vitest';
import { calculateCategoryMargins } from '../utils/categoryMarginCalculatorEngine';
import { INITIAL_CATEGORIES } from '../services/productCategoryTaxonomyService';
import { INITIAL_PRODUCTS } from '../services/productCatalogService';

describe('Category Margin Calculator Engine Unit Tests', () => {
  it('computes achieved gross margin percentage per category node', () => {
    const list = calculateCategoryMargins(INITIAL_CATEGORIES, INITIAL_PRODUCTS);
    expect(list.length).toBe(INITIAL_CATEGORIES.length);
    list.forEach(res => {
      expect(res.categoryId).toBeDefined();
      expect(res.achievedMarginPct).toBeGreaterThan(0);
      expect(res.marginHealthStatus).toBeDefined();
    });
  });
});
