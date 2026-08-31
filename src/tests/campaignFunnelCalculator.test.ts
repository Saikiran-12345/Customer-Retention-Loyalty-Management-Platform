import { describe, it, expect } from 'vitest';
import { calculateCampaignFunnel } from '../utils/campaignFunnelCalculator';
import { INITIAL_CAMPAIGNS } from '../constants/initialData';

describe('Campaign Funnel Calculator Unit Tests', () => {
  it('computes campaign conversion funnel stages and cost metrics', () => {
    const report = calculateCampaignFunnel(INITIAL_CAMPAIGNS[0]);
    expect(report.stages.length).toBe(4);
    expect(report.overallConversionRate).toBeGreaterThanOrEqual(0);
  });
});
