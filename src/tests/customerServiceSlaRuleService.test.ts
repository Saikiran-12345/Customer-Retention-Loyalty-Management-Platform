import { describe, it, expect, beforeEach } from 'vitest';
import { customerServiceSlaRuleService } from '../services/customerServiceSlaRuleService';

describe('Customer Service SLA Rule Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded support ticket SLA escalation rules', () => {
    const list = customerServiceSlaRuleService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new support ticket SLA rule', () => {
    const rule = customerServiceSlaRuleService.createRule({
      ruleTitle: 'Platinum Ultra Support SLA',
      customerTierTarget: 'Platinum',
      firstResponseTimeSlaHours: 2,
      resolutionTimeSlaHours: 8,
      escalationChannel: 'slack',
      autoAssignManager: true,
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.firstResponseTimeSlaHours).toBe(2);
  });
});
