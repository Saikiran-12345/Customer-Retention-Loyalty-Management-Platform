/**
 * Knowledge Base Search Query Analytics & Unanswered Defection Service
 */

import { storageService } from './storageService';

export interface KbSearchAnalyticsRecord {
  id: string;
  searchQueryPhrase: string;
  totalSearchVolumeCount: number;
  resultsReturnedCount: number;
  clickThroughRatePct: number;
  defectedToTicketCount: number;
}

const STORAGE_KEY = 'crm_kb_search_analytics_records';

export const INITIAL_KB_SEARCH_ANALYTICS_RECORDS: KbSearchAnalyticsRecord[] = [
  {
    id: 'kb-srch-1',
    searchQueryPhrase: 'How do I redeem double point vouchers',
    totalSearchVolumeCount: 1450,
    resultsReturnedCount: 8,
    clickThroughRatePct: 84.5,
    defectedToTicketCount: 12,
  },
  {
    id: 'kb-srch-2',
    searchQueryPhrase: 'Return shipping label free freight',
    totalSearchVolumeCount: 890,
    resultsReturnedCount: 2,
    clickThroughRatePct: 62.0,
    defectedToTicketCount: 45,
  },
];

export class SupportKbSearchEngineAnalyticsService {
  getAll(): KbSearchAnalyticsRecord[] {
    return storageService.getItem<KbSearchAnalyticsRecord[]>(STORAGE_KEY, INITIAL_KB_SEARCH_ANALYTICS_RECORDS);
  }
}

export const supportKbSearchEngineAnalyticsService = new SupportKbSearchEngineAnalyticsService();
