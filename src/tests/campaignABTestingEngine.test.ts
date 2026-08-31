import { describe, it, expect } from 'vitest';
import { analyzeCampaignABSplitTest } from '../utils/campaignABTestingEngine';

describe('Campaign AB Testing Engine Unit Tests', () => {
  it('selects statistically winning variant in split test', () => {
    const res = analyzeCampaignABSplitTest([
      { variantId: 'v-a', variantName: 'Variant A', impressionsCount: 1000, conversionsCount: 100, revenueGenerated: 5000 },
      { variantId: 'v-b', variantName: 'Variant B', impressionsCount: 1000, conversionsCount: 200, revenueGenerated: 10000 },
    ]);

    expect(res.winningVariantId).toBe('v-b');
    expect(res.conversionLiftPct).toBe(100);
    expect(res.isStatisticallySignificant).toBe(true);
  });
});
