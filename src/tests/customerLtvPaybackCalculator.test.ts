import { describe, it, expect } from 'vitest';
import { calculateCustomerLtvPayback } from '../utils/customerLtvPaybackCalculator';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer LTV Payback Calculator Unit Tests', () => {
  it('calculates CAC payback period and LTV to CAC ratios', () => {
    const metrics = calculateCustomerLtvPayback(INITIAL_CUSTOMERS[0]);
    expect(metrics.estimatedCac).toBeGreaterThan(0);
    expect(metrics.ltvToCacRatio).toBeGreaterThan(0);
    expect(metrics.financialHealthCategory).toBeDefined();
  });
});
