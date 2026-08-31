/**
 * Support Voice Call Transcript NLP Keyword Service
 */

import { storageService } from './storageService';

export interface CallNlpKeywordItem {
  id: string;
  extractedPhrase: string;
  frequencyInCallsCount: number;
  sentimentImpactTone: 'Positive' | 'Neutral' | 'Frustrated';
  recommendedKnowledgeBaseId: string;
}

const STORAGE_KEY = 'crm_call_nlp_keywords';

export const INITIAL_CALL_NLP_KEYWORDS: CallNlpKeywordItem[] = [
  {
    id: 'nlp-call-1',
    extractedPhrase: 'Shipping delay after Black Friday',
    frequencyInCallsCount: 145,
    sentimentImpactTone: 'Frustrated',
    recommendedKnowledgeBaseId: 'kb-102',
  },
  {
    id: 'nlp-call-2',
    extractedPhrase: 'How to double point rewards',
    frequencyInCallsCount: 220,
    sentimentImpactTone: 'Positive',
    recommendedKnowledgeBaseId: 'kb-101',
  },
];

export class SupportCallNlpKeywordService {
  getAll(): CallNlpKeywordItem[] {
    return storageService.getItem<CallNlpKeywordItem[]>(STORAGE_KEY, INITIAL_CALL_NLP_KEYWORDS);
  }
}

export const supportCallNlpKeywordService = new SupportCallNlpKeywordService();
