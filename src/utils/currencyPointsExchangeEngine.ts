/**
 * Multi-Currency Loyalty Points Calculation Engine
 */

import { CurrencyExchangeRateRule } from '../services/currencyPointsExchangeService';

export interface CurrencyPointsConversionResult {
  amountInCurrency: number;
  currencyCode: string;
  pointsEarned: number;
  pointsValueInCurrency: number;
}

/**
 * Calculates loyalty points earned and redemption value across international currencies
 */
export function calculateMultiCurrencyPoints(
  amountInCurrency: number,
  currencyCode: string,
  rules: CurrencyExchangeRateRule[]
): CurrencyPointsConversionResult {
  const rule = rules.find(r => r.currencyCode === currencyCode) || rules[0];
  const pointsEarned = Math.floor(amountInCurrency * rule.pointsEarnedPerUnitCurrency);
  const pointsValueInCurrency = Math.round((pointsEarned / 1000) * rule.monetaryValuePer1000Points * 100) / 100;

  return {
    amountInCurrency,
    currencyCode: rule.currencyCode,
    pointsEarned,
    pointsValueInCurrency,
  };
}
