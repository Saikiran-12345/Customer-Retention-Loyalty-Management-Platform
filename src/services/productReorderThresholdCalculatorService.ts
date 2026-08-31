/**
 * Product Inventory Safety Stock & Reorder Point Calculator Service
 */

import { storageService } from './storageService';

export interface ReorderThresholdItem {
  id: string;
  productSku: string;
  productName: string;
  dailySalesVelocityUnits: number;
  supplierLeadTimeDays: number;
  safetyStockBufferUnits: number;
  calculatedReorderPointUnits: number;
  currentStockUnits: number;
  needsReorder: boolean;
}

const STORAGE_KEY = 'crm_reorder_thresholds';

export const INITIAL_REORDER_THRESHOLDS: ReorderThresholdItem[] = [
  {
    id: 'ro-1',
    productSku: 'SKU-LEATHER-BAG-02',
    productName: 'Premium Italian Leather Tote Bag',
    dailySalesVelocityUnits: 5,
    supplierLeadTimeDays: 14,
    safetyStockBufferUnits: 30,
    calculatedReorderPointUnits: 100, // (5 * 14) + 30 = 100
    currentStockUnits: 45,
    needsReorder: true,
  },
  {
    id: 'ro-2',
    productSku: 'SKU-HEADPHONE-01',
    productName: 'Wireless Noise-Canceling Headphones',
    dailySalesVelocityUnits: 8,
    supplierLeadTimeDays: 10,
    safetyStockBufferUnits: 50,
    calculatedReorderPointUnits: 130, // (8 * 10) + 50 = 130
    currentStockUnits: 210,
    needsReorder: false,
  },
];

export class ProductReorderThresholdCalculatorService {
  getAll(): ReorderThresholdItem[] {
    return storageService.getItem<ReorderThresholdItem[]>(STORAGE_KEY, INITIAL_REORDER_THRESHOLDS);
  }
}

export const productReorderThresholdCalculatorService = new ProductReorderThresholdCalculatorService();
