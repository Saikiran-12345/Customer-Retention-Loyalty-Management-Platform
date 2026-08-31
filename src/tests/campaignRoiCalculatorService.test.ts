import { describe, it, expect } from 'vitest';
import { campaignRoiCalculatorService } from '../services/campaignRoiCalculatorService';

describe('Campaign ROI Calculator Service Unit Tests', () => {
  it('fetches campaign ROAS and net ROI reports', () => {
    const list = campaignRoiCalculatorService.getCampaignRoiReports();
    expect(list.length).toBeGreaterThan(0);
    list.forEach(c => {
      expect(c.roasRatio).toBeGreaterThan(0);
      expect(c.performanceTier).toBeDefined();
    });
  });
});
