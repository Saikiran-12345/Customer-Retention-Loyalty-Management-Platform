/**
 * Product Category Order Return & Refund Audit Service
 */

import { storageService } from './storageService';

export interface ReturnRateMetric {
  id: string;
  categoryName: string;
  totalOrdersCount: number;
  returnedOrdersCount: number;
  returnRatePercentage: number;
  refundVolumeUsd: number;
  primaryReturnReason: string;
}

const STORAGE_KEY = 'crm_category_returns';

export const INITIAL_RETURN_RATES: ReturnRateMetric[] = [
  {
    id: 'ret-rate-1',
    categoryName: 'Apparel & Fashion',
    totalOrdersCount: 1450,
    returnedOrdersCount: 95,
    returnRatePercentage: 6.55,
    refundVolumeUsd: 12400.0,
    primaryReturnReason: 'Wrong Size / Fit Issue',
  },
  {
    id: 'ret-rate-2',
    categoryName: 'Electronics & Audio',
    totalOrdersCount: 890,
    returnedOrdersCount: 22,
    returnRatePercentage: 2.47,
    refundVolumeUsd: 6500.0,
    primaryReturnReason: 'Defective Freight Box',
  },
];

export class ProductCategoryReturnRateService {
  getAll(): ReturnRateMetric[] {
    return storageService.getItem<ReturnRateMetric[]>(STORAGE_KEY, INITIAL_RETURN_RATES);
  }
}

export const productCategoryReturnRateService = new ProductCategoryReturnRateService();
