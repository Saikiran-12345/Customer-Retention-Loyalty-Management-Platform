import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyTierExpiryPolicyService } from '../services/loyaltyTierExpiryPolicyService';

describe('Loyalty Tier Expiry Policy Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded tier expiry policies', () => {
    const list = loyaltyTierExpiryPolicyService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new tier grace period expiration policy', () => {
    const pol = loyaltyTierExpiryPolicyService.createPolicy({
      policyName: 'Platinum Grace Policy',
      tierName: 'Platinum',
      gracePeriodDays: 90,
      pointsValidityMonths: 24,
      autoSendWarningEmailDays: 30,
      isSoftDowngradeAllowed: true,
    });

    expect(pol.id).toBeDefined();
    expect(pol.gracePeriodDays).toBe(90);
  });
});
