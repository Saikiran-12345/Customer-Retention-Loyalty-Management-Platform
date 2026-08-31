/**
 * Customer Communication & Contact Log Management Service
 */

import { storageService } from './storageService';

export interface CommunicationLogEntry {
  id: string;
  customerId: string;
  customerName: string;
  channel: 'email' | 'phone' | 'sms' | 'in_person' | 'app_chat';
  direction: 'inbound' | 'outbound';
  subject: string;
  notes: string;
  agentName: string;
  loggedAt: string;
  followupRequired: boolean;
}

const STORAGE_KEY = 'crm_communication_logs';

export const INITIAL_COMM_LOGS: CommunicationLogEntry[] = [
  {
    id: 'comm-1',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    channel: 'phone',
    direction: 'outbound',
    subject: 'VIP Member Anniversary Follow-up Call',
    notes: 'Inquired about reward catalog redemption process and express shipping options.',
    agentName: 'Sarah Jenkins',
    loggedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    followupRequired: false,
  },
  {
    id: 'comm-2',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    channel: 'email',
    direction: 'outbound',
    subject: 'Win-back Promotional Voucher Issued',
    notes: 'Sent 15% discount code + 250 bonus points incentive.',
    agentName: 'Sarah Jenkins',
    loggedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    followupRequired: true,
  },
];

export class CommunicationLogService {
  getAll(): CommunicationLogEntry[] {
    return storageService.getItem<CommunicationLogEntry[]>(STORAGE_KEY, INITIAL_COMM_LOGS);
  }

  getByCustomerId(customerId: string): CommunicationLogEntry[] {
    return this.getAll().filter(c => c.customerId === customerId);
  }

  logCommunication(
    customerId: string,
    customerName: string,
    channel: CommunicationLogEntry['channel'],
    direction: CommunicationLogEntry['direction'],
    subject: string,
    notes: string,
    agentName: string = 'Sarah Jenkins',
    followupRequired: boolean = false
  ): CommunicationLogEntry {
    const logs = this.getAll();
    const entry: CommunicationLogEntry = {
      id: `comm-${Date.now()}`,
      customerId,
      customerName,
      channel,
      direction,
      subject,
      notes,
      agentName,
      loggedAt: new Date().toISOString(),
      followupRequired,
    };

    logs.unshift(entry);
    storageService.setItem(STORAGE_KEY, logs);
    return entry;
  }
}

export const communicationLogService = new CommunicationLogService();
