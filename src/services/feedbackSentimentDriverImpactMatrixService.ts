/**
 * CSAT Driver Sentiment Impact Matrix Service
 */

import { storageService } from './storageService';

export interface DriverImpactRecord {
  id: string;
  driverCategory: string;
  positiveMentionsPct: number;
  negativeMentionsPct: number;
  netImpactScore: number;
}

const STORAGE_KEY = 'crm_driver_impact_records';

export const INITIAL_DRIVER_IMPACT_RECORDS: DriverImpactRecord[] = [
  {
    id: 'drv-imp-1',
    driverCategory: 'Product Quality & Packaging',
    positiveMentionsPct: 78.5,
    negativeMentionsPct: 8.2,
    netImpactScore: 70.3,
  },
  {
    id: 'drv-imp-2',
    driverCategory: 'Delivery Logistics Speed',
    positiveMentionsPct: 62.0,
    negativeMentionsPct: 18.5,
    netImpactScore: 43.5,
  },
];

export class FeedbackSentimentDriverImpactMatrixService {
  getAll(): DriverImpactRecord[] {
    return storageService.getItem<DriverImpactRecord[]>(STORAGE_KEY, INITIAL_DRIVER_IMPACT_RECORDS);
  }
}

export const feedbackSentimentDriverImpactMatrixService = new FeedbackSentimentDriverImpactMatrixService();
