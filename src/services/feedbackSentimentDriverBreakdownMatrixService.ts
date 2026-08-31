/**
 * Customer Satisfaction Driver Sentiment Breakdown Matrix Service
 */

import { storageService } from './storageService';

export interface DriverMatrixRecord {
  id: string;
  csatDriverName: string;
  positiveMentionsPct: number;
  negativeMentionsPct: number;
  netCsatImpactScore: number;
}

const STORAGE_KEY = 'crm_driver_matrix_records';

export const INITIAL_DRIVER_MATRIX_RECORDS: DriverMatrixRecord[] = [
  {
    id: 'drv-mat-1',
    csatDriverName: 'Product Quality & Packaging',
    positiveMentionsPct: 78.5,
    negativeMentionsPct: 8.2,
    netCsatImpactScore: 70.3,
  },
  {
    id: 'drv-mat-2',
    csatDriverName: 'Delivery Speed & Shipping Freight',
    positiveMentionsPct: 62.0,
    negativeMentionsPct: 18.5,
    netCsatImpactScore: 43.5,
  },
];

export class FeedbackSentimentDriverBreakdownMatrixService {
  getAll(): DriverMatrixRecord[] {
    return storageService.getItem<DriverMatrixRecord[]>(STORAGE_KEY, INITIAL_DRIVER_MATRIX_RECORDS);
  }
}

export const feedbackSentimentDriverBreakdownMatrixService = new FeedbackSentimentDriverBreakdownMatrixService();
