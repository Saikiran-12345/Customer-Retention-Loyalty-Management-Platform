import { describe, it, expect } from 'vitest';
import { evaluateAutoTaggingRules } from '../utils/customerTagRuleEngine';
import { DEFAULT_TAG_RULES } from '../services/customerTagRulesService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Tag Rule Engine Unit Tests', () => {
  it('evaluates auto-tagging rules against customer dataset', () => {
    const results = evaluateAutoTaggingRules(INITIAL_CUSTOMERS, DEFAULT_TAG_RULES);
    expect(results.length).toBe(DEFAULT_TAG_RULES.length);
    results.forEach(res => {
      expect(res.ruleId).toBeDefined();
      expect(res.applicableCustomerIds.length).toBeGreaterThanOrEqual(0);
    });
  });
});
