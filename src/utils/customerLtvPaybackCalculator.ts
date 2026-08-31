/**
 * Customer Acquisition Cost (CAC) Payback Period & LTV/CAC Ratio Engine
 */

import { Customer } from '../types';

export interface CustomerLtvPaybackMetrics {
  customerId: string;
  customerName: string;
  estimatedCac: number;
  grossMarginPct: number;
  cumulativeGrossProfit: number;
  paybackPeriodMonths: number;
  ltvToCacRatio: number;
  financialHealthCategory: 'Highly Profitable' | 'Healthy Unit Economics' | 'Break-Even' | 'Unprofitable CAC';
}

/**
 * Calculates CAC payback periods and unit economics ratios per customer segment
 */
export function calculateCustomerLtvPayback(
  customer: Customer,
  averageCac: number = 75,
  grossMarginPct: number = 0.40
): CustomerLtvPaybackMetrics {
  const estimatedCac = customer.segment === 'vip' ? 120 : averageCac;
  const cumulativeGrossProfit = Math.round(customer.totalSpend * grossMarginPct);

  const regDate = new Date(customer.registrationDate).getTime();
  const now = new Date().getTime();
  const monthsActive = Math.max(0.5, (now - regDate) / (1000 * 60 * 60 * 24 * 30.4));

  const monthlyGrossProfit = cumulativeGrossProfit / monthsActive;
  const paybackPeriodMonths = monthlyGrossProfit > 0 ? Math.round((estimatedCac / monthlyGrossProfit) * 10) / 10 : 24;

  const estimatedLtv = Math.round(customer.totalSpend * 1.5);
  const ltvToCacRatio = Math.round((estimatedLtv / estimatedCac) * 10) / 10;

  let financialHealthCategory: CustomerLtvPaybackMetrics['financialHealthCategory'] = 'Healthy Unit Economics';
  if (ltvToCacRatio >= 5.0) {
    financialHealthCategory = 'Highly Profitable';
  } else if (ltvToCacRatio >= 3.0) {
    financialHealthCategory = 'Healthy Unit Economics';
  } else if (ltvToCacRatio >= 1.0) {
    financialHealthCategory = 'Break-Even';
  } else {
    financialHealthCategory = 'Unprofitable CAC';
  }

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    estimatedCac,
    grossMarginPct: grossMarginPct * 100,
    cumulativeGrossProfit,
    paybackPeriodMonths,
    ltvToCacRatio,
    financialHealthCategory,
  };
}
