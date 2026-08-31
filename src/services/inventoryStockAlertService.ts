/**
 * E-Commerce Catalog Inventory Low-Stock Alert Service
 */

import { storageService } from './storageService';

export interface LowStockAlertItem {
  id: string;
  sku: string;
  productName: string;
  category: string;
  currentStock: number;
  reorderThreshold: number;
  alertLevel: 'critical_out_of_stock' | 'low_stock_warning' | 'adequate';
  supplierLeadTimeDays: number;
}

const STORAGE_KEY = 'crm_inventory_alerts';

export const INITIAL_STOCK_ALERTS: LowStockAlertItem[] = [
  {
    id: 'stk-101',
    sku: 'SKU-HEADPHONE-01',
    productName: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics & Audio',
    currentStock: 4,
    reorderThreshold: 15,
    alertLevel: 'low_stock_warning',
    supplierLeadTimeDays: 5,
  },
  {
    id: 'stk-102',
    sku: 'SKU-LEATHER-BAG-02',
    productName: 'Premium Italian Leather Tote Bag',
    category: 'Apparel & Accessories',
    currentStock: 0,
    reorderThreshold: 10,
    alertLevel: 'critical_out_of_stock',
    supplierLeadTimeDays: 14,
  },
];

export class InventoryStockAlertService {
  getAll(): LowStockAlertItem[] {
    return storageService.getItem<LowStockAlertItem[]>(STORAGE_KEY, INITIAL_STOCK_ALERTS);
  }
}

export const inventoryStockAlertService = new InventoryStockAlertService();
