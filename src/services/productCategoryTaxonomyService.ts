/**
 * Product Category Hierarchy & Taxonomy Manager Service
 */

import { storageService } from './storageService';

export interface ProductCategoryNode {
  id: string;
  categoryName: string;
  parentCategoryId?: string;
  slug: string;
  description: string;
  targetGrossMarginPct: number;
  isFeatured: boolean;
  totalProductsCount: number;
}

const STORAGE_KEY = 'crm_category_taxonomy';

export const INITIAL_CATEGORIES: ProductCategoryNode[] = [
  {
    id: 'cat-1',
    categoryName: 'Electronics & Gadgets',
    slug: 'electronics',
    description: 'Smartphones, wireless audio, smart lighting, and personal gadgets.',
    targetGrossMarginPct: 45.0,
    isFeatured: true,
    totalProductsCount: 142,
  },
  {
    id: 'cat-2',
    categoryName: 'Apparel & Fashion',
    slug: 'apparel',
    description: 'Organic cotton hoodies, t-shirts, activewear, and accessories.',
    targetGrossMarginPct: 65.0,
    isFeatured: true,
    totalProductsCount: 285,
  },
  {
    id: 'cat-3',
    categoryName: 'Home & Living Essentials',
    slug: 'home-living',
    description: 'Desk lamps, ergonomic office chairs, and home decor items.',
    targetGrossMarginPct: 55.0,
    isFeatured: false,
    totalProductsCount: 98,
  },
];

export class ProductCategoryTaxonomyService {
  getAll(): ProductCategoryNode[] {
    return storageService.getItem<ProductCategoryNode[]>(STORAGE_KEY, INITIAL_CATEGORIES);
  }

  createCategory(node: Omit<ProductCategoryNode, 'id' | 'totalProductsCount'>): ProductCategoryNode {
    const list = this.getAll();
    const cat: ProductCategoryNode = {
      ...node,
      id: `cat-${Date.now()}`,
      totalProductsCount: 0,
    };

    list.unshift(cat);
    storageService.setItem(STORAGE_KEY, list);
    return cat;
  }
}

export const productCategoryTaxonomyService = new ProductCategoryTaxonomyService();
