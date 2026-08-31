/**
 * Customer Retention & Loyalty Management Platform - Financial & Unit Economics Analytics Engine
 * 
 * Computes Gross Profit Margins, COGS Deductions, Customer Acquisition Cost (CAC) Multiples,
 * Payback Windows, Breakage Income, and Promotional Campaign ROI Metrics.
 */

export interface UnitEconomicsSummary {
  channelName: string;
  totalAdSpendUsd: number;
  acquiredCustomersCount: number;
  realizedCacUsd: number;
  averageFirstYearRevenueUsd: number;
  grossMarginPct: number;
  realizedGrossProfitUsd: number;
  cacPaybackMonths: number;
  ltvToCacRatio: number;
}

export interface BreakageFinancialProjection {
  quarterName: string;
  unredeemedPointsBalance: number;
  liabilityValueUsd: number;
  projectedBreakageRatePct: number;
  recognizedBreakageIncomeUsd: number;
  netRetainedLiabilityUsd: number;
}

/**
 * Calculates unit economics (CAC, LTV:CAC multiple, Payback Months) per channel
 */
export function calculateChannelUnitEconomics(
  channelName: string,
  adSpendUsd: number,
  customersAcquired: number,
  avgYear1RevenueUsd: number,
  grossMarginPct: number
): UnitEconomicsSummary {
  const cac = customersAcquired > 0 ? Math.round((adSpendUsd / customersAcquired) * 100) / 100 : 0;
  const year1Profit = Math.round((avgYear1RevenueUsd * (grossMarginPct / 100)) * 100) / 100;
  const monthlyProfit = year1Profit / 12;
  
  const paybackMonths = monthlyProfit > 0 ? Math.round((cac / monthlyProfit) * 10) / 10 : 99;
  const estimated3YrLtvProfit = year1Profit * 2.2;
  const ltvToCacRatio = cac > 0 ? Math.round((estimated3YrLtvProfit / cac) * 100) / 100 : 0;

  return {
    channelName,
    totalAdSpendUsd: adSpendUsd,
    acquiredCustomersCount: customersAcquired,
    realizedCacUsd: cac,
    averageFirstYearRevenueUsd: avgYear1RevenueUsd,
    grossMarginPct,
    realizedGrossProfitUsd: year1Profit,
    cacPaybackMonths: paybackMonths,
    ltvToCacRatio,
  };
}

/**
 * Calculates financial breakage income recognition from unredeemed expired points
 */
export function calculateBreakageIncome(
  quarterName: string,
  unredeemedPoints: number,
  pointValueUsdRate: number = 0.01,
  breakageRatePct: number = 15.0
): BreakageFinancialProjection {
  const liability = unredeemedPoints * pointValueUsdRate;
  const recognizedIncome = Math.round((liability * (breakageRatePct / 100)) * 100) / 100;
  const netRetained = Math.round((liability - recognizedIncome) * 100) / 100;

  return {
    quarterName,
    unredeemedPointsBalance: unredeemedPoints,
    liabilityValueUsd: liability,
    projectedBreakageRatePct: breakageRatePct,
    recognizedBreakageIncomeUsd: recognizedIncome,
    netRetainedLiabilityUsd: netRetained,
  };
}
