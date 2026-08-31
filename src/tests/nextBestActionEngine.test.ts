import { describe, it, expect } from 'vitest';
import { generateNextBestActions } from '../utils/nextBestActionEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Next Best Action Engine Unit Tests', () => {
  it('generates optimal next best action per customer', () => {
    const list = generateNextBestActions(INITIAL_CUSTOMERS);
    expect(list.length).toBe(INITIAL_CUSTOMERS.length);
    list.forEach(res => {
      expect(res.customerId).toBeDefined();
      expect(res.priorityScore).toBeGreaterThan(0);
    });
  });
});
