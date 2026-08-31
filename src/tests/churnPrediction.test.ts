import { describe, it, expect } from 'vitest';
import { predictCustomerChurn } from '../utils/churnPredictionEngine';
import { Customer } from '../types';

describe('Churn Prediction Engine Unit Tests', () => {
  const mockCustomer: Customer = {
    id: 'cust-test',
    customerCode: 'CUST-TEST',
    firstName: 'Test',
    lastName: 'User',
    email: 'test@example.com',
    phone: '555-0000',
    status: 'active',
    segment: 'regular',
    loyaltyTier: 'Bronze',
    loyaltyPoints: 100,
    totalPointsEarned: 100,
    totalPointsRedeemed: 0,
    totalPurchases: 1,
    totalSpend: 150,
    averageOrderValue: 150,
    lastPurchaseDate: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(), // 120 days ago
    registrationDate: '2023-01-01T00:00:00Z',
    lastActivityDate: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString(),
    address: { street: '', city: '', state: '', postalCode: '', country: '' },
    preferences: { preferredChannel: 'email', marketingOptIn: true, productCategories: [], loyaltyNotifications: true },
    tags: [],
    notesCount: 0,
    churnRiskScore: 75,
    engagementScore: 25,
    satisfactionRating: 2,
  };

  it('evaluates high churn risk for inactive customers with low CSAT', () => {
    const result = predictCustomerChurn(mockCustomer);
    expect(result.churnProbability).toBeGreaterThan(0.6);
    expect(['high', 'critical']).toContain(result.riskSeverity);
    expect(result.mitigationStrategy).toBeDefined();
  });
});
