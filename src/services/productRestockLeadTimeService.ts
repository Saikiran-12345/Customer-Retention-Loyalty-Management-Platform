/**
 * Product Restock Lead Time Prediction Service
 */

import { storageService } from './storageService';

export interface RestockPredictionItem {
  id: string;
  categoryName: string;
  supplierLocation: string;
  expectedShipmentDays: number;
  customsClearanceDays: number;
  totalLeadTimeDays: number; // Shipment + Customs
  riskOfDelayPct: number;
}

const STORAGE_KEY = 'crm_restock_predictions';

export const INITIAL_RESTOCK_PREDICTIONS: RestockPredictionItem[] = [
  {
    id: 'rst-1',
    categoryName: 'Apparel & Fashion',
    supplierLocation: 'Milan, Italy',
    expectedShipmentDays: 8,
    customsClearanceDays: 4,
    totalLeadTimeDays: 12,
    riskOfDelayPct: 15.0,
  },
  {
    id: 'rst-2',
    categoryName: 'Electronics & Audio',
    supplierLocation: 'Shenzhen, China',
    expectedShipmentDays: 12,
    customsClearanceDays: 6,
    totalLeadTimeDays: 18,
    riskOfDelayPct: 28.5,
  },
];

export class ProductRestockLeadTimeService {
  getAll(): RestockPredictionItem[] {
    return storageService.getItem<RestockPredictionItem[]>(STORAGE_KEY, INITIAL_RESTOCK_PREDICTIONS);
  }
}

export const productRestockLeadTimeService = new ProductRestockLeadTimeService();
