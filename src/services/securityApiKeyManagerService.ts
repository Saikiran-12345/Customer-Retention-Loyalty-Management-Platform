/**
 * API Access Key & Third-Party Integration Security Token Service
 */

import { storageService } from './storageService';

export interface ApiKeyItem {
  id: string;
  keyLabel: string;
  maskedApiKey: string;
  assignedService: 'Klaviyo Sync' | 'Shopify Webhook' | 'Zendesk Ticket Integration' | 'Stripe Gateway';
  status: 'active' | 'revoked' | 'expired';
  lastUsedAt: string;
}

const STORAGE_KEY = 'crm_api_keys';

export const INITIAL_API_KEYS: ApiKeyItem[] = [
  {
    id: 'key-1',
    keyLabel: 'Production Klaviyo Email Integration Token',
    maskedApiKey: 'pk_live_991823719823xxxx',
    assignedService: 'Klaviyo Sync',
    status: 'active',
    lastUsedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
  {
    id: 'key-2',
    keyLabel: 'Shopify Webhook Event Listener Key',
    maskedApiKey: 'shpat_881723182371xxxx',
    assignedService: 'Shopify Webhook',
    status: 'active',
    lastUsedAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
];

export class SecurityApiKeyManagerService {
  getAll(): ApiKeyItem[] {
    return storageService.getItem<ApiKeyItem[]>(STORAGE_KEY, INITIAL_API_KEYS);
  }
}

export const securityApiKeyManagerService = new SecurityApiKeyManagerService();
