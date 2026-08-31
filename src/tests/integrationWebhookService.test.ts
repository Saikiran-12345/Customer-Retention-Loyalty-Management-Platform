import { describe, it, expect, beforeEach } from 'vitest';
import { integrationWebhookService } from '../services/integrationWebhookService';

describe('Integration Webhook Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded integration webhooks', () => {
    const list = integrationWebhookService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new webhook endpoint configuration', () => {
    const wh = integrationWebhookService.createWebhook({
      name: 'Test Webhook',
      provider: 'custom_http',
      targetUrl: 'https://api.example.com/webhook',
      eventsTrigger: ['churn_alert'],
      secretToken: 'whsec_test',
      isActive: true,
    });

    expect(wh.id).toBeDefined();
    expect(wh.name).toBe('Test Webhook');
  });
});
