import { describe, it, expect } from 'vitest';
import { customerRFMClusteringService } from '../services/customerRFMClusteringService';

describe('Customer RFM Clustering Service Unit Tests', () => {
  it('fetches 5-cluster RFM segment profiles', () => {
    const list = customerRFMClusteringService.getClusterProfiles();
    expect(list.length).toBe(5);
    list.forEach(c => {
      expect(c.clusterName).toBeDefined();
      expect(typeof c.memberCount).toBe('number');
    });
  });
});
