/**
 * Customer Lifetime Value (LTV) Calculation & Predictive Financial Engine
 */

import { Customer, PurchaseRecord } from '../types';

export interface CustomerLtvMetrics {
  customerId: string;
  historicalLtv: number;
  predictedLtv3Years: number;
  averageOrderValue: number;
  purchaseFrequencyPerYear: number;
  customerLifespanYears: number;
  profitMarginPercentage: number;
  netLifetimeProfit: number;
}

/**
 * Calculates historical and 3-year projected LTV metrics for a customer
 */
export function calculateCustomerLtv(
  customer: Customer,
  customerOrders: PurchaseRecord[] = [],
  profitMarginPct: number = 0.35,
  discountRatePct: number = 0.10
): CustomerLtvMetrics {
  const historicalLtv = customer.totalSpend;
  const totalOrders = customer.totalPurchases || customerOrders.length || 1;
  const averageOrderValue = historicalLtv / totalOrders;

  const regDate = new Date(customer.registrationDate).getTime();
  const now = new Date().getTime();
  const accountAgeYears = Math.max(0.25, (now - regDate) / (1000 * 60 * 60 * 24 * 365.25));

  const purchaseFrequencyPerYear = totalOrders / accountAgeYears;
  const estimatedLifespanYears = Math.min(5, Math.max(1, 3.5 - customer.churnRiskScore / 40));

  const annualRevenue = averageOrderValue * purchaseFrequencyPerYear;
  let discountedProjectedRevenue = 0;

  for (let year = 1; year <= 3; year++) {
    const yearRevenue = annualRevenue * Math.pow(1 - customer.churnRiskScore / 150, year - 1);
    const discountedYearRevenue = yearRevenue / Math.pow(1 + discountRatePct, year);
    discountedProjectedRevenue += discountedYearRevenue;
  }

  const predictedLtv3Years = Math.round(historicalLtv + discountedProjectedRevenue);
  const netLifetimeProfit = Math.round(predictedLtv3Years * profitMarginPct);

  return {
    customerId: customer.id,
    historicalLtv: Math.round(historicalLtv),
    predictedLtv3Years,
    averageOrderValue: Math.round(averageOrderValue * 100) / 100,
    purchaseFrequencyPerYear: Math.round(purchaseFrequencyPerYear * 10) / 10,
    customerLifespanYears: Math.round(estimatedLifespanYears * 10) / 10,
    profitMarginPercentage: profitMarginPct * 100,
    netLifetimeProfit,
  };
}
