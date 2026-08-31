/**
 * Multi-Currency Loyalty Points Exchange Rate Service
 */

import { storageService } from './storageService';

export interface CurrencyExchangeRateRule {
  id: string;
  currencyCode: string; // e.g. USD, EUR, GBP, CAD, AUD, JPY
  currencySymbol: string;
  pointsEarnedPerUnitCurrency: number; // e.g. 1 USD = 1 pt, 1 EUR = 1.1 pts
  monetaryValuePer1000Points: number; // e.g. 1000 pts = $20 USD
  isActive: boolean;
}

const STORAGE_KEY = 'crm_currency_exchange_rules';

export const INITIAL_CURRENCY_RULES: CurrencyExchangeRateRule[] = [
  {
    id: 'curr-1',
    currencyCode: 'USD',
    currencySymbol: '$',
    pointsEarnedPerUnitCurrency: 1.0,
    monetaryValuePer1000Points: 20.0,
    isActive: true,
  },
  {
    id: 'curr-2',
    currencyCode: 'EUR',
    currencySymbol: '€',
    pointsEarnedPerUnitCurrency: 1.1,
    monetaryValuePer1000Points: 18.5,
    isActive: true,
  },
  {
    id: 'curr-3',
    currencyCode: 'GBP',
    currencySymbol: '£',
    pointsEarnedPerUnitCurrency: 1.25,
    monetaryValuePer1000Points: 16.0,
    isActive: true,
  },
  {
    id: 'curr-4',
    currencyCode: 'CAD',
    currencySymbol: 'CA$',
    pointsEarnedPerUnitCurrency: 0.75,
    monetaryValuePer1000Points: 26.0,
    isActive: true,
  },
];

export class CurrencyPointsExchangeService {
  getAll(): CurrencyExchangeRateRule[] {
    return storageService.getItem<CurrencyExchangeRateRule[]>(STORAGE_KEY, INITIAL_CURRENCY_RULES);
  }

  createRule(rule: Omit<CurrencyExchangeRateRule, 'id'>): CurrencyExchangeRateRule {
    const list = this.getAll();
    const item: CurrencyExchangeRateRule = {
      ...rule,
      id: `curr-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const currencyPointsExchangeService = new CurrencyPointsExchangeService();
