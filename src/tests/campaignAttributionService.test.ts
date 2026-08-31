import { describe, it, expect, beforeEach } from 'vitest';
import { campaignAttributionService } from '../services/campaignAttributionService';

describe('Campaign Attribution Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('calculates campaign attribution using linear model', () => {
    const results = campaignAttributionService.getAttribution('linear');
    expect(results.length).toBeGreaterThan(0);
    results.forEach(res => {
      expect(res.attributedRevenue).toBeGreaterThanOrEqual(0);
    });
  });

  it('calculates campaign attribution using first touch model', () => {
    const results = campaignAttributionService.getAttribution('first_touch');
    expect(results.length).toBeGreaterThan(0);
  });
});
