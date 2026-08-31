import { describe, it, expect } from 'vitest';
import { evaluateTicketSlaCompliance } from '../utils/customerServiceSlaEngine';
import { INITIAL_SERVICE_SLA_RULES } from '../services/customerServiceSlaRuleService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Service SLA Engine Unit Tests', () => {
  it('evaluates support ticket SLA compliance and breach status', () => {
    const res = evaluateTicketSlaCompliance(INITIAL_CUSTOMERS[0], 5, INITIAL_SERVICE_SLA_RULES);
    expect(res.customerId).toBe(INITIAL_CUSTOMERS[0].id);
    expect(typeof res.isBreached).toBe('boolean');
    expect(res.recommendedEscalation).toBeDefined();
  });
});
