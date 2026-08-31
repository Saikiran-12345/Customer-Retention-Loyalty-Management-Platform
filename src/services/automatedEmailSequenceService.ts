/**
 * Automated Multi-Step Drip Email Sequence Service
 */

import { storageService } from './storageService';

export interface EmailDripSequence {
  id: string;
  sequenceName: string;
  triggerEvent: 'user_registered' | 'first_purchase' | 'abandoned_cart' | 'tier_upgraded';
  totalStepsCount: number;
  totalEnrolledAccounts: number;
  averageConversionRatePct: number;
  isActive: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_email_sequences';

export const INITIAL_EMAIL_SEQUENCES: EmailDripSequence[] = [
  {
    id: 'seq-101',
    sequenceName: 'New Member Onboarding 3-Step Drip',
    triggerEvent: 'user_registered',
    totalStepsCount: 3,
    totalEnrolledAccounts: 640,
    averageConversionRatePct: 28.4,
    isActive: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'seq-102',
    sequenceName: 'Abandoned Cart 24-Hour Recovery Drip',
    triggerEvent: 'abandoned_cart',
    totalStepsCount: 2,
    totalEnrolledAccounts: 310,
    averageConversionRatePct: 19.8,
    isActive: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class AutomatedEmailSequenceService {
  getAll(): EmailDripSequence[] {
    return storageService.getItem<EmailDripSequence[]>(STORAGE_KEY, INITIAL_EMAIL_SEQUENCES);
  }

  createSequence(data: Omit<EmailDripSequence, 'id' | 'totalEnrolledAccounts' | 'averageConversionRatePct' | 'createdAt'>): EmailDripSequence {
    const list = this.getAll();
    const item: EmailDripSequence = {
      ...data,
      id: `seq-${Date.now()}`,
      totalEnrolledAccounts: 0,
      averageConversionRatePct: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const automatedEmailSequenceService = new AutomatedEmailSequenceService();
