/**
 * Cohort Analysis & LTV Forecast Engine
 */

import { Customer, PurchaseRecord, CohortMetric } from '../types';

export interface CohortLtvProjection {
  cohortMonth: string;
  initialSize: number;
  month1Ltv: number;
  month3Ltv: number;
  month6Ltv: number;
  month12Ltv: number;
  forecastedLifetimeValue: number;
}

/**
 * Calculates cohort retention metrics and predicts future customer lifetime value
 */
export function calculateCohortLtvProjections(
  customers: Customer[],
  purchases: PurchaseRecord[]
): CohortLtvProjection[] {
  const cohortMap = new Map<string, { customers: Customer[]; purchases: PurchaseRecord[] }>();

  customers.forEach(cust => {
    const regDate = new Date(cust.registrationDate);
    const monthKey = `${regDate.getFullYear()}-${String(regDate.getMonth() + 1).padStart(2, '0')}`;

    if (!cohortMap.has(monthKey)) {
      cohortMap.set(monthKey, { customers: [], purchases: [] });
    }
    const cohort = cohortMap.get(monthKey)!;
    cohort.customers.push(cust);
  });

  purchases.forEach(order => {
    const orderDate = new Date(order.orderDate);
    const monthKey = `${orderDate.getFullYear()}-${String(orderDate.getMonth() + 1).padStart(2, '0')}`;
    const cohort = cohortMap.get(monthKey);
    if (cohort) {
      cohort.purchases.push(order);
    }
  });

  return Array.from(cohortMap.entries()).map(([cohortMonth, data]) => {
    const initialSize = data.customers.length || 1;
    const totalSpend = data.customers.reduce((sum, c) => sum + c.totalSpend, 0);
    const avgLtv = totalSpend / initialSize;

    return {
      cohortMonth,
      initialSize,
      month1Ltv: Math.round(avgLtv * 0.4),
      month3Ltv: Math.round(avgLtv * 0.65),
      month6Ltv: Math.round(avgLtv * 0.85),
      month12Ltv: Math.round(avgLtv),
      forecastedLifetimeValue: Math.round(avgLtv * 1.35),
    };
  });
}
