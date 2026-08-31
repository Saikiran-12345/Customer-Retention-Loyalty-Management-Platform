import { describe, it, expect } from 'vitest';
import { calculateCampaignRoiMetrics } from '../utils/campaignRoiAnalyticsEngine';
import { INITIAL_CAMPAIGNS } from '../constants/initialData';

describe('Campaign ROI Analytics Engine Unit Tests', () => {
  it('calculates ROAS ratios and net profit for campaigns', () => {
    const res = calculateCampaignRoiMetrics(INITIAL_CAMPAIGNS);
    expect(res.length).toBe(INITIAL_CAMPAIGNS.length);
    res.forEach(item => {
      expect(item.campaignId).toBeDefined();
      expect(item.roasRatio).toBeGreaterThan(0);
    });
  });
});
