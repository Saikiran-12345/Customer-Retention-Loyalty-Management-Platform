/**
 * Product Bundle Offer & Co-Purchase Incentive Service
 */

import { storageService } from './storageService';

export interface ProductBundleRule {
  id: string;
  bundleTitle: string;
  primaryCategory: string;
  bundledCategory: string;
  bundleDiscountPct: number; // e.g. 15%
  bonusPointsAwarded: number; // e.g. 200 pts
  totalBundlesSold: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_product_bundles';

export const INITIAL_PRODUCT_BUNDLES: ProductBundleRule[] = [
  {
    id: 'bndl-1',
    bundleTitle: 'Audio + Accessories Bundle (15% Off)',
    primaryCategory: 'Electronics & Audio',
    bundledCategory: 'Accessories & Cables',
    bundleDiscountPct: 15,
    bonusPointsAwarded: 200,
    totalBundlesSold: 180,
    isActive: true,
  },
  {
    id: 'bndl-2',
    bundleTitle: 'Apparel Care Kit Bundle (20% Off)',
    primaryCategory: 'Apparel & Fashion',
    bundledCategory: 'Care & Maintenance',
    bundleDiscountPct: 20,
    bonusPointsAwarded: 300,
    totalBundlesSold: 95,
    isActive: true,
  },
];

export class ProductCategoryBundlingService {
  getAll(): ProductBundleRule[] {
    return storageService.getItem<ProductBundleRule[]>(STORAGE_KEY, INITIAL_PRODUCT_BUNDLES);
  }

  createBundle(data: Omit<ProductBundleRule, 'id' | 'totalBundlesSold'>): ProductBundleRule {
    const list = this.getAll();
    const item: ProductBundleRule = {
      ...data,
      id: `bndl-${Date.now()}`,
      totalBundlesSold: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const productCategoryBundlingService = new ProductCategoryBundlingService();
