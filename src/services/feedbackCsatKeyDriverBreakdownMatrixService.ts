/**
 * CSAT Key Driver Sentiment Breakdown Matrix Service
 */

import { storageService } from './storageService';

export interface CsatKeyDriverItem {
  id: string;
  driverCategory: string;
  positiveVolumePct: number;
  negativeVolumePct: number;
  netImpactScore: number;
}

const STORAGE_KEY = 'crm_csat_key_driver_items';

export const INITIAL_CSAT_KEY_DRIVER_ITEMS: CsatKeyDriverItem[] = [
  {
    id: 'csat-kd-1',
    driverCategory: 'Product Quality & Packaging',
    positiveVolumePct: 78.5,
    negativeVolumePct: 8.2,
    netImpactScore: 70.3,
  },
  {
    id: 'csat-kd-2',
    driverCategory: 'Delivery Logistics Speed',
    positiveVolumePct: 62.0,
    negativeVolumePct: 18.5,
    netImpactScore: 43.5,
  },
];

export class FeedbackCsatKeyDriverBreakdownMatrixService {
  getAll(): CsatKeyDriverItem[] {
    return storageService.getItem<CsatKeyDriverItem[]>(STORAGE_KEY, INITIAL_CSAT_KEY_DRIVER_ITEMS);
  }
}

export const feedbackCsatKeyDriverBreakdownMatrixService = new FeedbackCsatKeyDriverBreakdownMatrixService();
