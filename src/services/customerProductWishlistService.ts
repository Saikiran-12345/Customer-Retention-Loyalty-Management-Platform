/**
 * Customer Product Wishlist & Intent Vector Service
 */

import { storageService } from './storageService';

export interface CustomerWishlistItem {
  id: string;
  customerCode: string;
  customerName: string;
  productSku: string;
  productName: string;
  category: string;
  priceUsd: number;
  addedDaysAgo: number;
  isPriceDropped: boolean;
}

const STORAGE_KEY = 'crm_customer_wishlists';

export const INITIAL_WISHLIST_ITEMS: CustomerWishlistItem[] = [
  {
    id: 'wish-101',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    productSku: 'SKU-LEATHER-BAG-02',
    productName: 'Premium Italian Leather Tote Bag',
    category: 'Apparel & Accessories',
    priceUsd: 220.0,
    addedDaysAgo: 14,
    isPriceDropped: true,
  },
  {
    id: 'wish-102',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    productSku: 'SKU-HEADPHONE-01',
    productName: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics & Audio',
    priceUsd: 299.0,
    addedDaysAgo: 5,
    isPriceDropped: false,
  },
];

export class CustomerProductWishlistService {
  getAll(): CustomerWishlistItem[] {
    return storageService.getItem<CustomerWishlistItem[]>(STORAGE_KEY, INITIAL_WISHLIST_ITEMS);
  }
}

export const customerProductWishlistService = new CustomerProductWishlistService();
