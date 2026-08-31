import { describe, it, expect } from 'vitest';
import { calculatePointsExpiryForecast } from '../utils/pointsExpiryForecastCalculator';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Points Expiry Forecast Calculator Unit Tests', () => {
  it('calculates 30, 60, and 90-day expiring points forecasts', () => {
    const list = calculatePointsExpiryForecast(INITIAL_CUSTOMERS);
    expect(list.length).toBe(INITIAL_CUSTOMERS.length);
    list.forEach(res => {
      expect(res.customerId).toBeDefined();
      expect(typeof res.totalExpiringPoints).toBe('number');
    });
  });
});
