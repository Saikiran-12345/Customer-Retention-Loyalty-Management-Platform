import { describe, it, expect } from 'vitest';
import { calculateCustomerLtv } from '../utils/customerLtvCalculator';
import { Customer } from '../types';

describe('Customer LTV Calculator Unit Tests', () => {
  const mockCustomer: Customer = {
    id: 'cust-ltv',
    customerCode: 'CUST-LTV',
    firstName: 'Alice',
    lastName: 'Walker',
    email: 'alice@example.com',
    phone: '555-1111',
    status: 'vip',
    segment: 'vip',
    loyaltyTier: 'Gold',
    loyaltyPoints: 3000,
    totalPointsEarned: 4000,
    totalPointsRedeemed: 1000,
    totalPurchases: 10,
    totalSpend: 2500,
    averageOrderValue: 250,
    lastPurchaseDate: new Date().toISOString(),
    registrationDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityDate: new Date().toISOString(),
    address: { street: '', city: '', state: '', postalCode: '', country: '' },
    preferences: { preferredChannel: 'email', marketingOptIn: true, productCategories: [], loyaltyNotifications: true },
    tags: [],
    notesCount: 0,
    churnRiskScore: 15,
    engagementScore: 90,
  };

  it('calculates historical and 3-year projected LTV metrics', () => {
    const ltv = calculateCustomerLtv(mockCustomer);
    expect(ltv.historicalLtv).toBe(2500);
    expect(ltv.predictedLtv3Years).toBeGreaterThan(2500);
    expect(ltv.netLifetimeProfit).toBeGreaterThan(0);
  });
});
