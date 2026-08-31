import { describe, it, expect, beforeEach } from 'vitest';
import { customerService } from '../services/customerService';
import { purchaseService } from '../services/purchaseService';
import { loyaltyService } from '../services/loyaltyService';
import { retentionService } from '../services/retentionService';
import { feedbackService } from '../services/feedbackService';

describe('Domain Services Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded customers and allows new customer creation', () => {
    const customers = customerService.getAll();
    expect(customers.length).toBeGreaterThan(0);

    const newCustomer = customerService.create({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      phone: '(555) 999-8888',
      status: 'active',
      segment: 'regular',
      loyaltyTier: 'Bronze',
      loyaltyPoints: 100,
      lastPurchaseDate: null,
      address: { street: '123 Main St', city: 'Dallas', state: 'TX', postalCode: '75001', country: 'USA' },
      preferences: { preferredChannel: 'email', marketingOptIn: true, productCategories: [], loyaltyNotifications: true },
      tags: ['Test Tag'],
    });

    expect(newCustomer.id).toBeDefined();
    expect(newCustomer.customerCode).toContain('CUST-');
    expect(customerService.getById(newCustomer.id)).not.toBeNull();
  });

  it('records purchases and auto-awards points', () => {
    const customer = customerService.getAll()[0];
    const initialPoints = customer.loyaltyPoints;

    const purchase = purchaseService.createPurchase({
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerEmail: customer.email,
      orderDate: new Date().toISOString(),
      status: 'completed',
      subtotal: 200,
      taxAmount: 16,
      discountAmount: 0,
      shippingAmount: 0,
      totalAmount: 216,
      paymentMethod: 'credit_card',
      storeLocation: 'Online Store',
      items: [
        { id: '1', productId: 'p1', productName: 'Item A', sku: 'SKU1', category: 'General', unitPrice: 200, quantity: 1, discountAmount: 0, totalPrice: 200 },
      ],
    });

    expect(purchase.pointsEarned).toBeGreaterThan(0);
    const updatedCustomer = customerService.getById(customer.id)!;
    expect(updatedCustomer.loyaltyPoints).toBeGreaterThan(initialPoints);
  });

  it('executes reward redemptions when points balance is sufficient', () => {
    const customer = customerService.getAll()[0];
    const rewards = loyaltyService.getRewards();
    const reward = rewards[0];

    // Ensure customer has enough points
    customerService.update(customer.id, { loyaltyPoints: 2000 });

    const result = loyaltyService.redeemReward(customer.id, reward.id);
    expect(result.success).toBe(true);
    expect(result.redemption?.couponCode).toBeDefined();
  });

  it('evaluates retention overview stats', () => {
    const stats = retentionService.getOverviewStats();
    expect(stats.retentionRate).toBeGreaterThan(0);
    expect(stats.activeCustomersCount).toBeGreaterThan(0);
  });

  it('records customer feedback and updates CSAT metrics', () => {
    const customer = customerService.getAll()[0];
    const feedback = feedbackService.create({
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerEmail: customer.email,
      rating: 5,
      npsScore: 10,
      category: 'loyalty_program',
      sentiment: 'positive',
      comments: 'Great service!',
    });

    expect(feedback.id).toBeDefined();
    const stats = feedbackService.getSummaryStats();
    expect(stats.totalFeedbackCount).toBeGreaterThan(0);
  });
});
