import { describe, it, expect } from 'vitest';
import { evaluateLoyaltyTierMigrations } from '../utils/tierMigrationEngine';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Tier Migration Engine Unit Tests', () => {
  it('evaluates loyalty tier upgrades and downgrades for customer dataset', () => {
    const records = evaluateLoyaltyTierMigrations(INITIAL_CUSTOMERS);
    expect(records.length).toBe(INITIAL_CUSTOMERS.length);
    records.forEach(r => {
      expect(r.recommendedTier).toBeDefined();
      expect(r.reason).toBeDefined();
    });
  });
});
