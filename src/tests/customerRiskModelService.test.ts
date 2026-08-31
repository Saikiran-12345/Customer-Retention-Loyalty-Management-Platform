import { describe, it, expect } from 'vitest';
import { customerRiskModelService } from '../services/customerRiskModelService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Risk Model Service Unit Tests', () => {
  it('predicts churn risk metrics for customer payload', () => {
    const highRisk = customerRiskModelService.getHighRiskCustomers(INITIAL_CUSTOMERS);
    expect(highRisk).toBeDefined();
    highRisk.forEach(item => {
      expect(item.churnProbability).toBeGreaterThan(0);
      expect(item.mitigationStrategy).toBeDefined();
    });
  });
});
