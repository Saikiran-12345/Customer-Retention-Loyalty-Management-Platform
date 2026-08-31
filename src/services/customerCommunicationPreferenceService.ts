/**
 * Customer Communication Channel Preference Matrix Service
 */

import { storageService } from './storageService';

export interface CommunicationPreferenceItem {
  id: string;
  customerCode: string;
  customerName: string;
  preferredChannel: 'email' | 'sms' | 'push' | 'whatsapp';
  maxWeeklyFrequency: number; // e.g. 1, 2, 3 emails / week
  doNotDisturbQuietHours: boolean;
  quietHoursStart: string; // e.g. '22:00'
  quietHoursEnd: string; // e.g. '08:00'
  lastUpdated: string;
}

const STORAGE_KEY = 'crm_comm_preferences';

export const INITIAL_COMM_PREFERENCES: CommunicationPreferenceItem[] = [
  {
    id: 'comm-pref-1',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    preferredChannel: 'email',
    maxWeeklyFrequency: 2,
    doNotDisturbQuietHours: true,
    quietHoursStart: '21:00',
    quietHoursEnd: '09:00',
    lastUpdated: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'comm-pref-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    preferredChannel: 'sms',
    maxWeeklyFrequency: 1,
    doNotDisturbQuietHours: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    lastUpdated: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerCommunicationPreferenceService {
  getAll(): CommunicationPreferenceItem[] {
    return storageService.getItem<CommunicationPreferenceItem[]>(STORAGE_KEY, INITIAL_COMM_PREFERENCES);
  }

  updatePreference(id: string, updates: Partial<CommunicationPreferenceItem>): CommunicationPreferenceItem | null {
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

export const customerCommunicationPreferenceService = new CustomerCommunicationPreferenceService();
