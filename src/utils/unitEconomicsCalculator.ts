/**
 * E-Commerce Unit Economics & Margin Grade Calculator
 */

export interface UnitEconomicsGradeResult {
  cacPaybackMonths: number;
  ltvToCacRatio: number;
  performanceGrade: 'A+' | 'A' | 'B' | 'C';
}

export function evaluateUnitEconomicsGrade(
  cacUsd: number,
  annualGrossProfitPerCustomerUsd: number
): UnitEconomicsGradeResult {
  const monthlyProfit = annualGrossProfitPerCustomerUsd / 12;
  const paybackMonths = monthlyProfit > 0 ? Math.round((cacUsd / monthlyProfit) * 10) / 10 : 99;
  const ltvRatio = cacUsd > 0 ? Math.round(((annualGrossProfitPerCustomerUsd * 2.5) / cacUsd) * 10) / 10 : 0;

  let performanceGrade: UnitEconomicsGradeResult['performanceGrade'] = 'C';
  if (paybackMonths <= 6 && ltvRatio >= 4.0) performanceGrade = 'A+';
  else if (paybackMonths <= 9 && ltvRatio >= 3.0) performanceGrade = 'A';
  else if (paybackMonths <= 12) performanceGrade = 'B';

  return {
    cacPaybackMonths: paybackMonths,
    ltvToCacRatio: ltvRatio,
    performanceGrade,
  };
}
