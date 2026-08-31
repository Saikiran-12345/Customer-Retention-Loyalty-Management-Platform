import { describe, it, expect, beforeEach } from 'vitest';
import { customerTagRulesService } from '../services/customerTagRulesService';

describe('Customer Tag Rules Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches default tag assignment rules', () => {
    const rules = customerTagRulesService.getAll();
    expect(rules.length).toBeGreaterThan(0);
  });

  it('creates new auto-tagging rule', () => {
    const rule = customerTagRulesService.createRule({
      tagName: 'App User VIP',
      description: 'App user with 1000+ spend',
      conditionType: 'min_spend',
      conditionValue: 1000,
      badgeColor: 'sky',
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.tagName).toBe('App User VIP');
  });
});
