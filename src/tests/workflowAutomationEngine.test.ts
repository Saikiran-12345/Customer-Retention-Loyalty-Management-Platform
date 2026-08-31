import { describe, it, expect } from 'vitest';
import { evaluateWorkflowRules } from '../utils/workflowAutomationEngine';
import { INITIAL_WORKFLOW_RULES } from '../services/workflowAutomationService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Workflow Automation Engine Unit Tests', () => {
  it('evaluates workflow triggers against customer list', () => {
    const list = evaluateWorkflowRules(INITIAL_CUSTOMERS, INITIAL_WORKFLOW_RULES);
    expect(list.length).toBe(INITIAL_WORKFLOW_RULES.length);
    list.forEach(res => {
      expect(res.ruleId).toBeDefined();
      expect(res.triggeredCount).toBeGreaterThanOrEqual(0);
    });
  });
});
