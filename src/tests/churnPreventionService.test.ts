import { describe, it, expect, beforeEach } from 'vitest';
import { churnPreventionService } from '../services/churnPreventionService';

describe('Churn Prevention Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded churn playbooks', () => {
    const list = churnPreventionService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new churn playbook action', () => {
    const pb = churnPreventionService.addPlaybook({
      triggerRiskLevel: 'High Risk',
      actionTitle: 'VIP Concierge Phone Call',
      channel: 'agent_call',
      incentiveOffer: '$25 Gift Card',
      autoDispatch: false,
      successRatePercentage: 50,
    });

    expect(pb.id).toBeDefined();
    expect(pb.actionTitle).toBe('VIP Concierge Phone Call');
  });
});
