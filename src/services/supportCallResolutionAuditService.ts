/**
 * Support Call Quality & First-Contact Resolution Audit Service
 */

import { storageService } from './storageService';

export interface CallResolutionAuditItem {
  id: string;
  agentName: string;
  totalCallsHandledCount: number;
  firstContactResolutionRatePct: number;
  averageHandleTimeSeconds: number;
  customerSatisfactionScoreAvg: number;
  qaReviewGrade: 'A+' | 'A' | 'B' | 'C';
}

const STORAGE_KEY = 'crm_call_audits';

export const INITIAL_CALL_AUDITS: CallResolutionAuditItem[] = [
  {
    id: 'aud-call-1',
    agentName: 'Alex Morgan (Senior Support)',
    totalCallsHandledCount: 145,
    firstContactResolutionRatePct: 94.2,
    averageHandleTimeSeconds: 210,
    customerSatisfactionScoreAvg: 4.9,
    qaReviewGrade: 'A+',
  },
  {
    id: 'aud-call-2',
    agentName: 'Jordan Lee (Customer Desk)',
    totalCallsHandledCount: 180,
    firstContactResolutionRatePct: 88.5,
    averageHandleTimeSeconds: 245,
    customerSatisfactionScoreAvg: 4.6,
    qaReviewGrade: 'A',
  },
];

export class SupportCallResolutionAuditService {
  getAll(): CallResolutionAuditItem[] {
    return storageService.getItem<CallResolutionAuditItem[]>(STORAGE_KEY, INITIAL_CALL_AUDITS);
  }
}

export const supportCallResolutionAuditService = new SupportCallResolutionAuditService();
