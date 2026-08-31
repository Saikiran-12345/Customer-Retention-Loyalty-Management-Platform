import { describe, it, expect, beforeEach } from 'vitest';
import { customerConsentPrivacyService } from '../services/customerConsentPrivacyService';

describe('Customer Consent Privacy Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded privacy consent records', () => {
    const list = customerConsentPrivacyService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('updates customer privacy opt-in consent', () => {
    const updated = customerConsentPrivacyService.updateConsent('prv-1', { smsConsent: false });
    expect(updated?.smsConsent).toBe(false);
  });
});
