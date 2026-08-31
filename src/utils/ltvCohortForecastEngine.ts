/**
 * 3-Year Customer Lifetime Value (LTV) Projection Model Engine
 */

export interface LtvCohortForecastPoint {
  monthIndex: number; // e.g. Month 1 to Month 36
  monthLabel: string;
  projectedOrganicLtv: number;
  projectedLoyaltyBoostedLtv: number;
  cumulativeNetProfit: number;
}

/**
 * Generates 3-year (36-month) LTV projection curves comparing organic spend vs loyalty-boosted spend
 */
export function generate3YearLtvCohortForecast(baselineMonthlySpend: number = 85.0): LtvCohortForecastPoint[] {
  const forecast: LtvCohortForecastPoint[] = [];

  let organicSum = 0;
  let loyaltySum = 0;

  for (let m = 1; m <= 36; m++) {
    // Retention decay curve
    const retentionDecay = Math.max(0.25, Math.pow(0.94, m - 1));
    const monthlyOrganic = baselineMonthlySpend * retentionDecay;
    const monthlyLoyalty = baselineMonthlySpend * 1.35 * retentionDecay;

    organicSum += monthlyOrganic;
    loyaltySum += monthlyLoyalty;

    forecast.push({
      monthIndex: m,
      monthLabel: `M${m}`,
      projectedOrganicLtv: Math.round(organicSum),
      projectedLoyaltyBoostedLtv: Math.round(loyaltySum),
      cumulativeNetProfit: Math.round((loyaltySum - organicSum) * 0.45),
    });
  }

  return forecast;
}
