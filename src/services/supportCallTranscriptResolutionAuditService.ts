/**
 * Support Call Transcript Resolution & Satisfaction Audit Service
 */

import { storageService } from './storageService';

export interface CallResolutionAuditRecord {
  id: string;
  callLogId: string;
  customerName: string;
  supportAgentName: string;
  callDurationMinutes: number;
  customerCsatRatingScore: number; // 1 to 5
  resolutionStatus: 'resolved_first_call' | 'escalated_to_supervisor' | 'followup_required';
}

const STORAGE_KEY = 'crm_call_resolution_audit_records';

export const INITIAL_CALL_RESOLUTION_AUDIT_RECORDS: CallResolutionAuditRecord[] = [
  {
    id: 'call-res-1',
    callLogId: 'CALL-LOG-991',
    customerName: 'Sarah Jenkins',
    supportAgentName: 'Jessica Taylor',
    callDurationMinutes: 6.5,
    customerCsatRatingScore: 5,
    resolutionStatus: 'resolved_first_call',
  },
  {
    id: 'call-res-2',
    callLogId: 'CALL-LOG-992',
    customerName: 'Michael Chen',
    supportAgentName: 'Alex Morgan',
    callDurationMinutes: 12.0,
    customerCsatRatingScore: 4,
    resolutionStatus: 'resolved_first_call',
  },
];

export class SupportCallTranscriptResolutionAuditService {
  getAll(): CallResolutionAuditRecord[] {
    return storageService.getItem<CallResolutionAuditRecord[]>(STORAGE_KEY, INITIAL_CALL_RESOLUTION_AUDIT_RECORDS);
  }
}

export const supportCallTranscriptResolutionAuditService = new SupportCallTranscriptResolutionAuditService();
