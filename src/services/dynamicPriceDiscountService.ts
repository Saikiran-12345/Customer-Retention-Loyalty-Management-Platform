/**
 * Dynamic Cart Discount & Tiered Volume Pricing Service
 */

import { storageService } from './storageService';

export interface DynamicDiscountRule {
  id: string;
  ruleName: string;
  minCartSubtotalUsd: number;
  discountPercentage: number;
  bonusGiftThreshold: boolean;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_dynamic_discounts';

export const INITIAL_DYNAMIC_DISCOUNTS: DynamicDiscountRule[] = [
  {
    id: 'dyn-1',
    ruleName: '$100+ Cart Tier: 10% Off Instant Discount',
    minCartSubtotalUsd: 100.0,
    discountPercentage: 10,
    bonusGiftThreshold: false,
    isActive: true,
  },
  {
    id: 'dyn-2',
    ruleName: '$250+ Cart Tier: 20% Off + Free VIP Gift Box',
    minCartSubtotalUsd: 250.0,
    discountPercentage: 20,
    bonusGiftThreshold: true,
    isActive: true,
  },
];

export class DynamicPriceDiscountService {
  getAll(): DynamicDiscountRule[] {
    return storageService.getItem<DynamicDiscountRule[]>(STORAGE_KEY, INITIAL_DYNAMIC_DISCOUNTS);
  }

  createRule(rule: Omit<DynamicDiscountRule, 'id'>): DynamicDiscountRule {
    const list = this.getAll();
    const item: DynamicDiscountRule = {
      ...rule,
      id: `dyn-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const dynamicPriceDiscountService = new DynamicPriceDiscountService();
