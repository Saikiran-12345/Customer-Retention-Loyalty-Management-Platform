import { describe, it, expect } from 'vitest';
import { evaluateDynamicSegmentRules } from '../utils/customerSegmentationRuleEvaluator';
import { DEFAULT_DYNAMIC_RULES } from '../services/customerSegmentRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Segmentation Rule Evaluator Unit Tests', () => {
  it('evaluates segment rules against customer dataset', () => {
    const results = evaluateDynamicSegmentRules(INITIAL_CUSTOMERS, DEFAULT_DYNAMIC_RULES);
    expect(results.length).toBe(DEFAULT_DYNAMIC_RULES.length);
    results.forEach(res => {
      expect(res.ruleId).toBeDefined();
      expect(res.matchedCustomersCount).toBeGreaterThanOrEqual(0);
    });
  });
});
