import { describe, it, expect } from 'vitest';
import { buildCustomReportDataset } from '../utils/reportQueryEngine';
import { INITIAL_CUSTOMERS, INITIAL_PURCHASES } from '../constants/initialData';

describe('Report Query Engine Unit Tests', () => {
  it('builds filtered customer report dataset with aggregate totals', () => {
    const res = buildCustomReportDataset(INITIAL_CUSTOMERS, INITIAL_PURCHASES, {
      includedTiers: ['Gold', 'Platinum', 'Diamond'],
      minSpend: 500,
      selectedColumns: ['firstName', 'email', 'totalSpend', 'loyaltyPoints'],
    });

    expect(res.rows.length).toBeGreaterThan(0);
    expect(res.aggregateTotalSpend).toBeGreaterThan(0);
    expect(res.rows[0].email).toBeDefined();
  });
});
