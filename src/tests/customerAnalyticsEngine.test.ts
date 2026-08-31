import { describe, it, expect } from 'vitest';
import { calculateRFMScores, calculateRFMDistribution } from '../utils/customerAnalyticsEngine';
import { INITIAL_CUSTOMERS, INITIAL_PURCHASES } from '../constants/initialData';

describe('RFM Customer Analytics Engine Unit Tests', () => {
  it('calculates RFM quintile scores for customer dataset', () => {
    const rfmScores = calculateRFMScores(INITIAL_CUSTOMERS, INITIAL_PURCHASES);
    expect(rfmScores.length).toBe(INITIAL_CUSTOMERS.length);
    rfmScores.forEach(score => {
      expect(score.recencyScore).toBeGreaterThanOrEqual(1);
      expect(score.recencyScore).toBeLessThanOrEqual(5);
      expect(score.frequencyScore).toBeGreaterThanOrEqual(1);
      expect(score.frequencyScore).toBeLessThanOrEqual(5);
      expect(score.monetaryScore).toBeGreaterThanOrEqual(1);
      expect(score.monetaryScore).toBeLessThanOrEqual(5);
    });
  });

  it('aggregates RFM distribution summary', () => {
    const rfmScores = calculateRFMScores(INITIAL_CUSTOMERS, INITIAL_PURCHASES);
    const summary = calculateRFMDistribution(rfmScores);
    expect(summary).toBeDefined();
  });
});
