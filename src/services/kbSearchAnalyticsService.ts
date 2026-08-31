/**
 * Customer Self-Service Knowledge Base Search Query Analytics Service
 */

import { storageService } from './storageService';

export interface KbSearchQueryItem {
  id: string;
  searchQueryText: string;
  searchCount: number;
  clickThroughToArticlePct: number;
  zeroResultsFound: boolean;
}

const STORAGE_KEY = 'crm_kb_search_queries';

export const INITIAL_KB_SEARCHES: KbSearchQueryItem[] = [
  {
    id: 'kb-srch-1',
    searchQueryText: 'how to redeem points voucher at checkout',
    searchCount: 1240,
    clickThroughToArticlePct: 88.5,
    zeroResultsFound: false,
  },
  {
    id: 'kb-srch-2',
    searchQueryText: 'international shipping lead time for EU orders',
    searchCount: 450,
    clickThroughToArticlePct: 62.0,
    zeroResultsFound: false,
  },
];

export class KbSearchAnalyticsService {
  getAll(): KbSearchQueryItem[] {
    return storageService.getItem<KbSearchQueryItem[]>(STORAGE_KEY, INITIAL_KB_SEARCHES);
  }
}

export const kbSearchAnalyticsService = new KbSearchAnalyticsService();
