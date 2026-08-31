import { describe, it, expect, beforeEach } from 'vitest';
import { campaignAudienceSegmentService } from '../services/campaignAudienceSegmentService';

describe('Campaign Audience Segment Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded campaign audience segments', () => {
    const list = campaignAudienceSegmentService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new target audience segment definition', () => {
    const aud = campaignAudienceSegmentService.createAudience({
      segmentName: 'High Value VIPs',
      description: 'Gold+ members',
      includedTierList: ['Gold', 'Platinum'],
      minSpendThreshold: 1000,
      maxChurnRiskScore: 30,
      estimatedAudienceSize: 150,
      isExclusionSegment: false,
    });

    expect(aud.id).toBeDefined();
    expect(aud.minSpendThreshold).toBe(1000);
  });
});
