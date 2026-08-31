import { describe, it, expect } from 'vitest';
import { calculateCustomerMilestones } from '../utils/customerLifetimeMilestonesEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Customer Lifetime Milestones Engine Unit Tests', () => {
  it('calculates milestone achievements for customer profile', () => {
    const milestones = calculateCustomerMilestones(INITIAL_CUSTOMERS[0]);
    expect(milestones.length).toBeGreaterThan(0);
    expect(milestones[0].title).toBeDefined();
  });
});
