/**
 * Category Inventory Turnover Velocity Service
 */

import { storageService } from './storageService';

export interface CategoryInventoryTurnItem {
  id: string;
  categoryName: string;
  annualInventoryTurns: number; // e.g. 6.2 turns/yr
  averageDaysToSellInventory: number; // e.g. 58 days
  turnoverEfficiencyGrade: 'A+' | 'A' | 'B' | 'C';
}

const STORAGE_KEY = 'crm_category_inventory_turns';

export const INITIAL_INVENTORY_TURNS: CategoryInventoryTurnItem[] = [
  {
    id: 'turn-1',
    categoryName: 'Apparel & Fashion',
    annualInventoryTurns: 8.5,
    averageDaysToSellInventory: 42,
    turnoverEfficiencyGrade: 'A+',
  },
  {
    id: 'turn-2',
    categoryName: 'Electronics & Audio',
    annualInventoryTurns: 5.2,
    averageDaysToSellInventory: 70,
    turnoverEfficiencyGrade: 'A',
  },
];

export class ProductCategoryInventoryTurnService {
  getAll(): CategoryInventoryTurnItem[] {
    return storageService.getItem<CategoryInventoryTurnItem[]>(STORAGE_KEY, INITIAL_INVENTORY_TURNS);
  }
}

export const productCategoryInventoryTurnService = new ProductCategoryInventoryTurnService();
