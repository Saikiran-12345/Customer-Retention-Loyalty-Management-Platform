/**
 * Multi-Touch Channel Conversion Transaction Ledger Service
 */

import { storageService } from './storageService';

export interface ConversionLedgerRecord {
  id: string;
  orderReferenceId: string;
  customerName: string;
  firstTouchChannel: string;
  lastTouchChannel: string;
  orderTotalUsd: number;
  conversionTimestamp: string;
}

const STORAGE_KEY = 'crm_conversion_ledger_records';

export const INITIAL_CONVERSION_LEDGER_RECORDS: ConversionLedgerRecord[] = [
  {
    id: 'cnv-1',
    orderReferenceId: 'ORD-99182',
    customerName: 'Sarah Jenkins',
    firstTouchChannel: 'Google PPC Search',
    lastTouchChannel: 'Email Promo Newsletter',
    orderTotalUsd: 145.0,
    conversionTimestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'cnv-2',
    orderReferenceId: 'ORD-88172',
    customerName: 'Michael Chen',
    firstTouchChannel: 'Instagram Ad',
    lastTouchChannel: 'SMS Flash Promo',
    orderTotalUsd: 210.0,
    conversionTimestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CampaignChannelConversionLedgerService {
  getAll(): ConversionLedgerRecord[] {
    return storageService.getItem<ConversionLedgerRecord[]>(STORAGE_KEY, INITIAL_CONVERSION_LEDGER_RECORDS);
  }
}

export const campaignChannelConversionLedgerService = new CampaignChannelConversionLedgerService();
