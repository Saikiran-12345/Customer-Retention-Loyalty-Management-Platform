/**
 * Product Catalog & SKU Category Management Service
 */

import { storageService } from './storageService';

export interface ProductCatalogItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  costPrice: number;
  stockQuantity: number;
  totalUnitsSold: number;
  isPopular: boolean;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_product_catalog';

export const INITIAL_PRODUCTS: ProductCatalogItem[] = [
  {
    id: 'prod-1',
    sku: 'SKU-ELEC-01',
    name: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics',
    unitPrice: 199.99,
    costPrice: 85.00,
    stockQuantity: 145,
    totalUnitsSold: 320,
    isPopular: true,
    isActive: true,
  },
  {
    id: 'prod-2',
    sku: 'SKU-APPA-02',
    name: 'Organic Cotton Premium Hoodie',
    category: 'Apparel',
    unitPrice: 79.99,
    costPrice: 28.00,
    stockQuantity: 280,
    totalUnitsSold: 512,
    isPopular: true,
    isActive: true,
  },
  {
    id: 'prod-3',
    sku: 'SKU-HOME-03',
    name: 'Smart Ambient Desk Lamp',
    category: 'Home & Living',
    unitPrice: 129.99,
    costPrice: 48.00,
    stockQuantity: 92,
    totalUnitsSold: 184,
    isPopular: false,
    isActive: true,
  },
];

export class ProductCatalogService {
  getAll(): ProductCatalogItem[] {
    return storageService.getItem<ProductCatalogItem[]>(STORAGE_KEY, INITIAL_PRODUCTS);
  }

  createProduct(item: Omit<ProductCatalogItem, 'id' | 'totalUnitsSold'>): ProductCatalogItem {
    const list = this.getAll();
    const newProd: ProductCatalogItem = {
      ...item,
      id: `prod-${Date.now()}`,
      totalUnitsSold: 0,
    };

    list.unshift(newProd);
    storageService.setItem(STORAGE_KEY, list);
    return newProd;
  }
}

export const productCatalogService = new ProductCatalogService();
