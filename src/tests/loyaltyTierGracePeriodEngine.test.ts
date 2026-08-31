import { describe, it, expect } from 'vitest';
import { evaluateCustomerGracePeriod } from '../utils/loyaltyTierGracePeriodEngine';
import { INITIAL_EXPIRY_POLICIES } from '../services/loyaltyTierExpiryPolicyService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Loyalty Tier Grace Period Engine Unit Tests', () => {
  it('evaluates whether customer is within tier grace period', () => {
    const res = evaluateCustomerGracePeriod(INITIAL_CUSTOMERS[0], INITIAL_EXPIRY_POLICIES);
    expect(res.customerId).toBe(INITIAL_CUSTOMERS[0].id);
    expect(typeof res.isInGracePeriod).toBe('boolean');
    expect(res.recommendedAction).toBeDefined();
  });
});
