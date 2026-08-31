/**
 * Customer Satisfaction Driver Sentiment Breakdown Service
 */

import { storageService } from './storageService';

export interface SentimentDriverBreakdownItem {
  id: string;
  driverCategory: string; // e.g. "Shipping Speed", "Product Quality", "Customer Support", "Checkout Ease"
  positiveVolumePct: number;
  negativeVolumePct: number;
  netDriverScore: number; // Pos - Neg
}

const STORAGE_KEY = 'crm_sentiment_driver_breakdowns';

export const INITIAL_SENTIMENT_DRIVERS: SentimentDriverBreakdownItem[] = [
  {
    id: 'drv-bd-1',
    driverCategory: 'Product Packaging & Quality',
    positiveVolumePct: 78.5,
    negativeVolumePct: 8.2,
    netDriverScore: 70.3,
  },
  {
    id: 'drv-bd-2',
    driverCategory: 'Delivery Logistics Speed',
    positiveVolumePct: 62.0,
    negativeVolumePct: 18.5,
    netDriverScore: 43.5,
  },
];

export class FeedbackSentimentDriverBreakdownService {
  getAll(): SentimentDriverBreakdownItem[] {
    return storageService.getItem<SentimentDriverBreakdownItem[]>(STORAGE_KEY, INITIAL_SENTIMENT_DRIVERS);
  }
}

export const feedbackSentimentDriverBreakdownService = new FeedbackSentimentDriverBreakdownService();
