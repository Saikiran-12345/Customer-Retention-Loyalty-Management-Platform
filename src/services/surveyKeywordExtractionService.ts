/**
 * Customer Feedback Keyword & N-Gram Frequency Extraction Service
 */

import { storageService } from './storageService';

export interface KeywordFrequencyItem {
  id: string;
  keywordPhrase: string;
  mentionCount: number;
  sentimentTone: 'Positive' | 'Neutral' | 'Negative';
  impactScore: number;
}

const STORAGE_KEY = 'crm_keyword_frequencies';

export const INITIAL_KEYWORD_FREQUENCIES: KeywordFrequencyItem[] = [
  {
    id: 'kw-1',
    keywordPhrase: 'Fast Delivery & Packaging',
    mentionCount: 420,
    sentimentTone: 'Positive',
    impactScore: 8.5,
  },
  {
    id: 'kw-2',
    keywordPhrase: 'Expired Promo Voucher',
    mentionCount: 145,
    sentimentTone: 'Negative',
    impactScore: -6.2,
  },
];

export class SurveyKeywordExtractionService {
  getAll(): KeywordFrequencyItem[] {
    return storageService.getItem<KeywordFrequencyItem[]>(STORAGE_KEY, INITIAL_KEYWORD_FREQUENCIES);
  }
}

export const surveyKeywordExtractionService = new SurveyKeywordExtractionService();
