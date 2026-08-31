/**
 * Customer Behavioral Segmentation & Purchase Velocity Calculation Engine
 */

import { Customer, PurchaseRecord } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface CustomerBehavioralProfile {
  customerId: string;
  customerName: string;
  purchaseVelocityPerMonth: number;
  spendVelocityPerMonth: number;
  daysBetweenOrdersAverage: number;
  preferredProductCategory: string;
  discountSensitivityScore: number; // 0 - 100
  brandLoyaltyScore: number; // 0 - 100
  recommendedSegment: 'High Velocity VIP' | 'Steady Frequent' | 'Occasional High Value' | 'Bargain Seeker' | 'Stagnant Single Buyer';
}

/**
 * Calculates behavioral velocity metrics and assigns target segmentation labels
 */
export function calculateCustomerBehavioralProfile(
  customer: Customer,
  purchases: PurchaseRecord[] = []
): CustomerBehavioralProfile {
  const customerOrders = purchases.filter(p => p.customerId === customer.id);
  const totalOrders = customer.totalPurchases || customerOrders.length || 1;
  const totalSpend = customer.totalSpend;

  const regDate = new Date(customer.registrationDate).getTime();
  const now = new Date().getTime();
  const monthsActive = Math.max(1, Math.round((now - regDate) / (1000 * 60 * 60 * 24 * 30.4)));

  const purchaseVelocityPerMonth = Math.round((totalOrders / monthsActive) * 10) / 10;
  const spendVelocityPerMonth = Math.round((totalSpend / monthsActive) * 100) / 100;
  const daysBetweenOrdersAverage = totalOrders > 1 ? Math.round((monthsActive * 30.4) / totalOrders) : 90;

  // Calculate discount sensitivity from order discount totals
  const totalDiscounts = customerOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
  const discountPct = totalSpend > 0 ? (totalDiscounts / (totalSpend + totalDiscounts)) * 100 : 0;
  const discountSensitivityScore = Math.min(100, Math.round(discountPct * 2.5));

  // Determine top product category
  const categoryCounts = new Map<string, number>();
  customerOrders.forEach(order => {
    order.items.forEach(item => {
      categoryCounts.set(item.category, (categoryCounts.get(item.category) || 0) + item.quantity);
    });
  });

  let preferredProductCategory = 'General';
  let maxCount = 0;
  categoryCounts.forEach((count, cat) => {
    if (count > maxCount) {
      maxCount = count;
      preferredProductCategory = cat;
    }
  });

  const brandLoyaltyScore = Math.min(100, Math.round((customer.loyaltyPoints / 50) + (customer.totalPurchases * 8)));

  let recommendedSegment: CustomerBehavioralProfile['recommendedSegment'] = 'Steady Frequent';
  if (purchaseVelocityPerMonth >= 2.0 && spendVelocityPerMonth >= 300) {
    recommendedSegment = 'High Velocity VIP';
  } else if (purchaseVelocityPerMonth >= 1.0) {
    recommendedSegment = 'Steady Frequent';
  } else if (spendVelocityPerMonth >= 250) {
    recommendedSegment = 'Occasional High Value';
  } else if (discountSensitivityScore >= 40) {
    recommendedSegment = 'Bargain Seeker';
  } else if (totalOrders <= 1) {
    recommendedSegment = 'Stagnant Single Buyer';
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    purchaseVelocityPerMonth,
    spendVelocityPerMonth,
    daysBetweenOrdersAverage,
    preferredProductCategory,
    discountSensitivityScore,
    brandLoyaltyScore,
    recommendedSegment,
  };
}
