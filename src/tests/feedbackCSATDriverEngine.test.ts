import { describe, it, expect } from 'vitest';
import { analyzeCSATDrivers } from '../utils/feedbackCSATDriverEngine';
import { INITIAL_FEEDBACKS } from '../constants/initialData';

describe('CSAT Driver Engine Unit Tests', () => {
  it('analyzes customer feedback categories and driver impact scores', () => {
    const drivers = analyzeCSATDrivers(INITIAL_FEEDBACKS);
    expect(drivers.length).toBeGreaterThan(0);
    drivers.forEach(d => {
      expect(d.averageRating).toBeGreaterThanOrEqual(1);
      expect(d.impactScore).toBeGreaterThanOrEqual(0);
    });
  });
});
