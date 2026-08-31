import { describe, it, expect, beforeEach } from 'vitest';
import { csatTaxonomyCategoryService } from '../services/csatTaxonomyCategoryService';

describe('CSAT Taxonomy Category Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded CSAT taxonomy driver categories', () => {
    const list = csatTaxonomyCategoryService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new CSAT driver category', () => {
    const cat = csatTaxonomyCategoryService.createCategory({
      categoryName: 'Packaging Quality',
      sentimentTone: 'positive',
      impactWeight: 9,
      keywords: ['box', 'packaging', 'unboxing'],
      description: 'Unboxing experience',
      isActive: true,
    });

    expect(cat.id).toBeDefined();
    expect(cat.categoryName).toBe('Packaging Quality');
  });
});
