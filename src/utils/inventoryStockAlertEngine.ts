/**
 * Inventory Stock Depletion & Reorder Recommendation Engine
 */

import { LowStockAlertItem } from '../services/inventoryStockAlertService';

export interface ReorderRecommendation {
  productSku: string;
  productName: string;
  recommendedReorderQuantity: number;
  urgencyLevel: 'Immediate Re-Order' | 'Standard Re-Order' | 'In Stock';
}

/**
 * Calculates recommended reorder batch quantities for low-stock catalog products
 */
export function calculateReorderRecommendations(items: LowStockAlertItem[]): ReorderRecommendation[] {
  return items.map(item => {
    const deficit = Math.max(0, item.reorderThreshold - item.currentStock);
    const recommendedReorderQuantity = deficit + item.reorderThreshold * 2;

    let urgencyLevel: ReorderRecommendation['urgencyLevel'] = 'In Stock';
    if (item.currentStock === 0) urgencyLevel = 'Immediate Re-Order';
    else if (item.currentStock <= item.reorderThreshold) urgencyLevel = 'Standard Re-Order';

    return {
      productSku: item.sku,
      productName: item.productName,
      recommendedReorderQuantity,
      urgencyLevel,
    };
  });
}
