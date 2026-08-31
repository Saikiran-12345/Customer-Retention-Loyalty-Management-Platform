/**
 * Enterprise Webhook Event Subscription Registry Service
 */

import { storageService } from './storageService';

export interface WebhookSubscription {
  id: string;
  endpointUrl: string;
  subscribedEvents: string[]; // e.g. ['customer.created', 'points.earned', 'tier.upgraded']
  secretKey: string;
  failureRetryCount: number;
  lastDeliveryStatus: '200 OK' | '500 Server Error' | 'Pending';
  isActive: boolean;
}

const STORAGE_KEY = 'crm_webhook_subscriptions';

export const INITIAL_WEBHOOK_SUBSCRIPTIONS: WebhookSubscription[] = [
  {
    id: 'sub-1',
    endpointUrl: 'https://api.merchantstore.com/webhooks/crm-events',
    subscribedEvents: ['customer.created', 'loyalty.tier_upgraded', 'points.redeemed'],
    secretKey: 'whsec_99182318237192837198237918237918',
    failureRetryCount: 0,
    lastDeliveryStatus: '200 OK',
    isActive: true,
  },
  {
    id: 'sub-2',
    endpointUrl: 'https://hooks.zapier.com/hooks/catch/912839/x812z',
    subscribedEvents: ['churn.risk_alert', 'survey.csat_submitted'],
    secretKey: 'whsec_88172318237192837198237918237918',
    failureRetryCount: 0,
    lastDeliveryStatus: '200 OK',
    isActive: true,
  },
];

export class WebhookSubscriptionRegistryService {
  getAll(): WebhookSubscription[] {
    return storageService.getItem<WebhookSubscription[]>(STORAGE_KEY, INITIAL_WEBHOOK_SUBSCRIPTIONS);
  }

  createSubscription(data: Omit<WebhookSubscription, 'id' | 'secretKey' | 'failureRetryCount' | 'lastDeliveryStatus'>): WebhookSubscription {
    const list = this.getAll();
    const item: WebhookSubscription = {
      ...data,
      id: `sub-${Date.now()}`,
      secretKey: `whsec_${Math.random().toString(36).substring(2)}`,
      failureRetryCount: 0,
      lastDeliveryStatus: '200 OK',
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const webhookSubscriptionRegistryService = new WebhookSubscriptionRegistryService();
