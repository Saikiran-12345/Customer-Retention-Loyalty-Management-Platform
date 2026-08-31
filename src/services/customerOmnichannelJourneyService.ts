/**
 * Customer Multi-Touchpoint Journey Timeline Service
 */

import { storageService } from './storageService';

export interface TouchpointJourneyStep {
  id: string;
  customerCode: string;
  customerName: string;
  touchpointChannel: 'email_click' | 'sms_received' | 'website_visit' | 'store_purchase' | 'support_call';
  campaignName: string;
  conversionUpliftValueUsd: number;
  timestamp: string;
}

const STORAGE_KEY = 'crm_journey_touchpoints';

export const INITIAL_TOUCHPOINTS: TouchpointJourneyStep[] = [
  {
    id: 'tch-101',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    touchpointChannel: 'email_click',
    campaignName: 'Spring Collection 20% Off Newsletter',
    conversionUpliftValueUsd: 145.0,
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'tch-102',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    touchpointChannel: 'sms_received',
    campaignName: 'VIP Double Points Weekend Flash Sale',
    conversionUpliftValueUsd: 210.0,
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerOmnichannelJourneyService {
  getAll(): TouchpointJourneyStep[] {
    return storageService.getItem<TouchpointJourneyStep[]>(STORAGE_KEY, INITIAL_TOUCHPOINTS);
  }
}

export const customerOmnichannelJourneyService = new CustomerOmnichannelJourneyService();
