import { describe, it, expect } from 'vitest';
import { loyaltyPointExpirerService } from '../services/loyaltyPointExpirerService';

describe('Loyalty Point Expirer Service Unit Tests', () => {
  it('fetches 90-day points expiry forecasts', () => {
    const list = loyaltyPointExpirerService.getExpiryForecasts();
    expect(list.length).toBeGreaterThan(0);
    list.forEach(f => {
      expect(f.customerName).toBeDefined();
      expect(f.warningStatus).toBeDefined();
    });
  });
});
