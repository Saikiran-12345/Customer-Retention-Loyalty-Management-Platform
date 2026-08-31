/**
 * Customer Satisfaction Driver Sentiment Registry Service
 */

import { storageService } from './storageService';

export interface CsatSentimentRegistryRecord {
  id: string;
  driverCategory: string;
  positiveMentionsCount: number;
  negativeMentionsCount: number;
  netScore: number;
}

const STORAGE_KEY = 'crm_csat_sentiment_registry_records';

export const INITIAL_CSAT_REGISTRY_RECORDS: CsatSentimentRegistryRecord[] = [
  {
    id: 'csat-reg-1',
    driverCategory: 'Product Packaging & Quality',
    positiveMentionsCount: 1450,
    negativeMentionsCount: 120,
    netScore: 78.4,
  },
  {
    id: 'csat-reg-2',
    driverCategory: 'Delivery Logistics Speed',
    positiveMentionsCount: 890,
    negativeMentionsCount: 240,
    netScore: 57.5,
  },
];

export class FeedbackCsatDriverSentimentRegistryService {
  getAll(): CsatSentimentRegistryRecord[] {
    return storageService.getItem<CsatSentimentRegistryRecord[]>(STORAGE_KEY, INITIAL_CSAT_REGISTRY_RECORDS);
  }
}

export const feedbackCsatDriverSentimentRegistryService = new FeedbackCsatDriverSentimentRegistryService();
