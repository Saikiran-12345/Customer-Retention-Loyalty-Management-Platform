/**
 * Third-Party Integration Webhook Endpoint Service
 */

import { storageService } from './storageService';

export interface IntegrationWebhook {
  id: string;
  name: string;
  provider: 'slack' | 'shopify' | 'zapier' | 'segment' | 'custom_http';
  targetUrl: string;
  eventsTrigger: Array<'churn_alert' | 'tier_upgrade' | 'nps_detractor' | 'reward_redeemed'>;
  secretToken: string;
  isActive: boolean;
  totalEventsDispatched: number;
  lastDispatchedAt?: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_integration_webhooks';

export const INITIAL_WEBHOOKS: IntegrationWebhook[] = [
  {
    id: 'wh-1',
    name: 'Slack #crm-alerts Channel Webhook',
    provider: 'slack',
    targetUrl: 'https://hooks.slack.com/services/T00/B00/XXXX',
    eventsTrigger: ['churn_alert', 'nps_detractor'],
    secretToken: 'whsec_slack_99120',
    isActive: true,
    totalEventsDispatched: 42,
    lastDispatchedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'wh-2',
    name: 'Shopify Store Customer Sync Zapier Webhook',
    provider: 'zapier',
    targetUrl: 'https://hooks.zapier.com/hooks/catch/12345/abcde/',
    eventsTrigger: ['tier_upgrade', 'reward_redeemed'],
    secretToken: 'whsec_zapier_4412',
    isActive: true,
    totalEventsDispatched: 128,
    lastDispatchedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class IntegrationWebhookService {
  getAll(): IntegrationWebhook[] {
    return storageService.getItem<IntegrationWebhook[]>(STORAGE_KEY, INITIAL_WEBHOOKS);
  }

  createWebhook(data: Omit<IntegrationWebhook, 'id' | 'totalEventsDispatched' | 'createdAt'>): IntegrationWebhook {
    const list = this.getAll();
    const newWh: IntegrationWebhook = {
      ...data,
      id: `wh-${Date.now()}`,
      totalEventsDispatched: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(newWh);
    storageService.setItem(STORAGE_KEY, list);
    return newWh;
  }
}

export const integrationWebhookService = new IntegrationWebhookService();
