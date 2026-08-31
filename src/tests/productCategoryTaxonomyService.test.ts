import { describe, it, expect, beforeEach } from 'vitest';
import { productCategoryTaxonomyService } from '../services/productCategoryTaxonomyService';

describe('Product Category Taxonomy Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded category taxonomy nodes', () => {
    const list = productCategoryTaxonomyService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new product category node', () => {
    const cat = productCategoryTaxonomyService.createCategory({
      categoryName: 'Footwear & Shoes',
      slug: 'footwear',
      description: 'Running shoes and sneakers',
      targetGrossMarginPct: 55.0,
      isFeatured: true,
    });

    expect(cat.id).toBeDefined();
    expect(cat.slug).toBe('footwear');
  });
});
