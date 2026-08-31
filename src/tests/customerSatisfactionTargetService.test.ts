import { describe, it, expect, beforeEach } from 'vitest';
import { customerSatisfactionTargetService } from '../services/customerSatisfactionTargetService';

describe('Customer Satisfaction Target Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded CSAT SLA targets', () => {
    const list = customerSatisfactionTargetService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new CSAT SLA benchmark target', () => {
    const target = customerSatisfactionTargetService.createTarget({
      targetName: 'High Priority SLA',
      minCsatRatingTarget: 4.8,
      minNpsScoreTarget: 60,
      maxResponseTimeHours: 2,
      minResolutionRatePct: 96,
      isStrictEnforcement: true,
    });

    expect(target.id).toBeDefined();
    expect(target.minCsatRatingTarget).toBe(4.8);
  });
});
