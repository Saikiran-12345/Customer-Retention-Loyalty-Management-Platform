import { describe, it, expect, beforeEach } from 'vitest';
import { workflowAutomationService } from '../services/workflowAutomationService';

describe('Workflow Automation Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded workflow rules', () => {
    const list = workflowAutomationService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new automated workflow rule', () => {
    const rule = workflowAutomationService.createWorkflow({
      name: 'Welcome Points Auto-Grant',
      triggerEvent: 'first_order_completed',
      actionType: 'grant_points',
      actionPayload: { points: 250 },
      isActive: true,
    });

    expect(rule.id).toBeDefined();
    expect(rule.triggerEvent).toBe('first_order_completed');
  });
});
