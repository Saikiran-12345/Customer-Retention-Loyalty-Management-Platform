import { describe, it, expect } from 'vitest';
import { calculateRFMMigrationVelocity } from '../utils/customerRFMScoreMatrixEngine';
import { INITIAL_CUSTOMERS, INITIAL_PURCHASES } from '../constants/initialData';

describe('Customer RFM Score Matrix Engine Unit Tests', () => {
  it('calculates RFM score migration velocity deltas', () => {
    const list = calculateRFMMigrationVelocity(INITIAL_CUSTOMERS, INITIAL_PURCHASES);
    expect(list.length).toBe(INITIAL_CUSTOMERS.length);
    list.forEach(item => {
      expect(item.currentRfmScore).toBeGreaterThan(0);
      expect(item.velocityTrend).toBeDefined();
    });
  });
});
