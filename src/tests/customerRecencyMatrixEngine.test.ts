import { describe, it, expect } from 'vitest';
import { calculateCustomerRecencyDecay } from '../utils/customerRecencyMatrixEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Recency Matrix Engine Unit Tests', () => {
  it('calculates recency decay rates and reactivation probabilities', () => {
    const profile = calculateCustomerRecencyDecay(INITIAL_CUSTOMERS[0]);
    expect(profile.decayRateScore).toBeGreaterThanOrEqual(0);
    expect(profile.reactivationProbabilityPct).toBeGreaterThan(0);
    expect(profile.decayCategory).toBeDefined();
  });
});
