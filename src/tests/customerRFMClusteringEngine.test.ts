import { describe, it, expect } from 'vitest';
import { classifyCustomerRFMClusters } from '../utils/customerRFMClusteringEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer RFM Clustering Engine Unit Tests', () => {
  it('classifies customer accounts into 5 RFM clusters', () => {
    const res = classifyCustomerRFMClusters(INITIAL_CUSTOMERS);
    expect(res.length).toBe(5);
    res.forEach(c => {
      expect(c.clusterId).toBeDefined();
      expect(c.recommendedMarketingAction).toBeDefined();
    });
  });
});
