/**
 * Support Call Recording & NLP Transcript Sentiment Service
 */

import { storageService } from './storageService';

export interface CallTranscriptRecord {
  id: string;
  customerCode: string;
  customerName: string;
  callDurationSeconds: number;
  sentimentTone: 'Positive' | 'Neutral' | 'Frustrated Detractor';
  keyIssuesIdentified: string[];
  assignedAgent: string;
  recordedAt: string;
}

const STORAGE_KEY = 'crm_call_transcripts';

export const INITIAL_CALL_TRANSCRIPTS: CallTranscriptRecord[] = [
  {
    id: 'call-101',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    callDurationSeconds: 420,
    sentimentTone: 'Frustrated Detractor',
    keyIssuesIdentified: ['Voucher Code Expired', 'Point Multiplier Question'],
    assignedAgent: 'Senior Agent (Alex)',
    recordedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'call-102',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    callDurationSeconds: 180,
    sentimentTone: 'Positive',
    keyIssuesIdentified: ['Tier Upgrade Confirmation'],
    assignedAgent: 'Support Agent (Jordan)',
    recordedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SupportCallTranscriptService {
  getAll(): CallTranscriptRecord[] {
    return storageService.getItem<CallTranscriptRecord[]>(STORAGE_KEY, INITIAL_CALL_TRANSCRIPTS);
  }
}

export const supportCallTranscriptService = new SupportCallTranscriptService();
