import { describe, it, expect, beforeEach } from 'vitest';
import { productCatalogService } from '../services/productCatalogService';

describe('Product Catalog Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded product catalog items', () => {
    const list = productCatalogService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new product catalog item', () => {
    const prod = productCatalogService.createProduct({
      sku: 'SKU-TEST-99',
      name: 'Test Product',
      category: 'Electronics',
      unitPrice: 99.99,
      costPrice: 40.00,
      stockQuantity: 100,
      isPopular: false,
      isActive: true,
    });

    expect(prod.id).toBeDefined();
    expect(prod.sku).toBe('SKU-TEST-99');
  });
});
