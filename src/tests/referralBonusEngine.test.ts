import { describe, it, expect } from 'vitest';
import { calculateReferralReward } from '../utils/referralBonusEngine';
import { Customer } from '../types';

describe('Referral Bonus Engine Unit Tests', () => {
  const mockCustomer: Customer = {
    id: 'cust-ref',
    customerCode: 'CUST-REF',
    firstName: 'Diamond',
    lastName: 'User',
    email: 'diamond@example.com',
    phone: '555-9999',
    status: 'vip',
    segment: 'vip',
    loyaltyTier: 'Diamond',
    loyaltyPoints: 10000,
    totalPointsEarned: 12000,
    totalPointsRedeemed: 2000,
    totalPurchases: 25,
    totalSpend: 7500,
    averageOrderValue: 300,
    lastPurchaseDate: new Date().toISOString(),
    registrationDate: '2023-01-01T00:00:00Z',
    lastActivityDate: new Date().toISOString(),
    address: { street: '', city: '', state: '', postalCode: '', country: '' },
    preferences: { preferredChannel: 'email', marketingOptIn: true, productCategories: [], loyaltyNotifications: true },
    tags: [],
    notesCount: 0,
    churnRiskScore: 5,
    engagementScore: 98,
  };

  it('calculates tier bonus points and referral coupon discount for Diamond member', () => {
    const calc = calculateReferralReward(mockCustomer);
    expect(calc.totalPointsGranted).toBe(1000); // 500 base + 500 Diamond bonus
    expect(calc.voucherDiscountPct).toBe(25);
  });
});
