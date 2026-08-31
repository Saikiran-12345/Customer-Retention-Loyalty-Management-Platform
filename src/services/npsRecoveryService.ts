/**
 * NPS Detractor Outreach & Recovery Workflow Service
 */

import { storageService } from './storageService';
import { feedbackService } from './feedbackService';

export interface NPSRecoveryCase {
  id: string;
  feedbackId: string;
  customerId: string;
  customerName: string;
  npsScore: number;
  comments: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'escalated';
  assignedAgent: string;
  goodwillPointsGranted: number;
  resolutionNotes?: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_nps_recovery_cases';

export const INITIAL_NPS_CASES: NPSRecoveryCase[] = [
  {
    id: 'nps-rec-1',
    feedbackId: 'fb-102',
    customerId: 'cust-103',
    customerName: 'Robert Taylor',
    npsScore: 3,
    comments: 'Order shipment was delayed by 4 days without tracking notification.',
    status: 'in_progress',
    assignedAgent: 'Sarah Jenkins',
    goodwillPointsGranted: 150,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class NpsRecoveryService {
  getAll(): NPSRecoveryCase[] {
    return storageService.getItem<NPSRecoveryCase[]>(STORAGE_KEY, INITIAL_NPS_CASES);
  }

  createRecoveryCase(feedbackId: string, customerId: string, customerName: string, npsScore: number, comments: string): NPSRecoveryCase {
    const cases = this.getAll();
    const newCase: NPSRecoveryCase = {
      id: `nps-rec-${Date.now()}`,
      feedbackId,
      customerId,
      customerName,
      npsScore,
      comments,
      status: 'pending',
      assignedAgent: 'Sarah Jenkins',
      goodwillPointsGranted: 0,
      createdAt: new Date().toISOString(),
    };

    cases.unshift(newCase);
    storageService.setItem(STORAGE_KEY, cases);
    return newCase;
  }
}

export const npsRecoveryService = new NpsRecoveryService();
