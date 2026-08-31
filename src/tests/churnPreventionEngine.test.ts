import { describe, it, expect } from 'vitest';
import { matchCustomerRetentionInterventions } from '../utils/churnPreventionEngine';
import { INITIAL_PLAYBOOKS } from '../services/churnPreventionService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Churn Prevention Engine Unit Tests', () => {
  it('matches customer risk scores with retention playbooks', () => {
    const list = matchCustomerRetentionInterventions(INITIAL_CUSTOMERS, INITIAL_PLAYBOOKS);
    expect(list.length).toBe(INITIAL_CUSTOMERS.length);
    list.forEach(item => {
      expect(item.customerId).toBeDefined();
      expect(item.riskCategory).toBeDefined();
    });
  });
});
