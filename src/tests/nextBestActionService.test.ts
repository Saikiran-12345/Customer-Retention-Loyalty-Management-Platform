import { describe, it, expect } from 'vitest';
import { nextBestActionService } from '../services/nextBestActionService';

describe('Next Best Action Service Unit Tests', () => {
  it('fetches customer next best action recommendations', () => {
    const list = nextBestActionService.getRecommendations();
    expect(list.length).toBeGreaterThan(0);
    list.forEach(r => {
      expect(r.customerName).toBeDefined();
      expect(r.recommendedHeadline).toBeDefined();
    });
  });
});
