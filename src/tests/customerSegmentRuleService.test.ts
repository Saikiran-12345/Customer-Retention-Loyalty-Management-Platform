import { describe, it, expect, beforeEach } from 'vitest';
import { customerSegmentRuleService } from '../services/customerSegmentRuleService';

describe('Customer Segment Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches default segment rules', () => {
    const rules = customerSegmentRuleService.getAll();
    expect(rules.length).toBeGreaterThan(0);
  });

  it('creates new dynamic segment rule', () => {
    const rule = customerSegmentRuleService.createRule({
      name: 'High Points VIPs',
      targetSegment: 'vip',
      description: 'Members with 5000+ points',
      minPoints: 5000,
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.minPoints).toBe(5000);
  });
});
