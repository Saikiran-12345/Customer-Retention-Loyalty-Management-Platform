import { describe, it, expect, beforeEach } from 'vitest';
import { customerTierHistoryService } from '../services/customerTierHistoryService';

describe('Customer Tier History Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded tier migration audit logs', () => {
    const logs = customerTierHistoryService.getAll();
    expect(logs.length).toBeGreaterThan(0);
  });

  it('records new tier migration log', () => {
    const entry = customerTierHistoryService.logMigration(
      'cust-101',
      'Alex Morgan',
      'Silver',
      'Gold',
      'Spend crossed $1,000 threshold',
      1150
    );

    expect(entry.id).toBeDefined();
    expect(entry.newTier).toBe('Gold');
  });
});
