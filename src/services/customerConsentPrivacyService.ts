/**
 * GDPR / CCPA Privacy Consent Management & Data Subject Access Request (DSAR) Service
 */

import { storageService } from './storageService';

export interface PrivacyConsentRecord {
  id: string;
  customerCode: string;
  customerName: string;
  emailConsent: boolean;
  smsConsent: boolean;
  marketingAnalyticsConsent: boolean;
  thirdPartySharingConsent: boolean;
  dsarRequestType?: 'export_data' | 'delete_account' | 'opt_out';
  dsarStatus?: 'pending' | 'in_review' | 'fulfilled';
  lastUpdated: string;
}

const STORAGE_KEY = 'crm_privacy_consents';

export const INITIAL_CONSENT_RECORDS: PrivacyConsentRecord[] = [
  {
    id: 'prv-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    emailConsent: true,
    smsConsent: true,
    marketingAnalyticsConsent: true,
    thirdPartySharingConsent: false,
    dsarRequestType: undefined,
    dsarStatus: undefined,
    lastUpdated: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'prv-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    emailConsent: true,
    smsConsent: false,
    marketingAnalyticsConsent: true,
    thirdPartySharingConsent: false,
    dsarRequestType: 'export_data',
    dsarStatus: 'fulfilled',
    lastUpdated: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'prv-3',
    customerCode: 'CUST-1003',
    customerName: 'Elena Rostova',
    emailConsent: true,
    smsConsent: true,
    marketingAnalyticsConsent: true,
    thirdPartySharingConsent: true,
    dsarRequestType: undefined,
    dsarStatus: undefined,
    lastUpdated: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerConsentPrivacyService {
  getAll(): PrivacyConsentRecord[] {
    return storageService.getItem<PrivacyConsentRecord[]>(STORAGE_KEY, INITIAL_CONSENT_RECORDS);
  }

  updateConsent(id: string, updates: Partial<PrivacyConsentRecord>): PrivacyConsentRecord | null {
    const list = this.getAll();
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return null;

    list[idx] = {
      ...list[idx],
      ...updates,
      lastUpdated: new Date().toISOString(),
    };

    storageService.setItem(STORAGE_KEY, list);
    return list[idx];
  }
}

export const customerConsentPrivacyService = new CustomerConsentPrivacyService();
