/**
 * Financial Balance Sheet Loyalty Points Liability Forecast Service
 */

import { storageService } from './storageService';

export interface PointsLiabilityForecast {
  id: string;
  forecastQuarter: string; // e.g. "Q2 2026", "Q3 2026"
  totalOutstandingPointsBalance: number;
  financialLiabilityValueUsd: number; // e.g. $42,500
  projectedExpiredPointsBalance: number;
  projectedBreakageValueUsd: number; // e.g. $8,500
}

const STORAGE_KEY = 'crm_points_liability_forecasts';

export const INITIAL_LIABILITY_FORECASTS: PointsLiabilityForecast[] = [
  {
    id: 'liab-1',
    forecastQuarter: 'Q2 2026',
    totalOutstandingPointsBalance: 4250000,
    financialLiabilityValueUsd: 42500.0,
    projectedExpiredPointsBalance: 650000,
    projectedBreakageValueUsd: 6500.0,
  },
  {
    id: 'liab-2',
    forecastQuarter: 'Q3 2026',
    totalOutstandingPointsBalance: 5100000,
    financialLiabilityValueUsd: 51000.0,
    projectedExpiredPointsBalance: 820000,
    projectedBreakageValueUsd: 8200.0,
  },
];

export class LoyaltyPointsLiabilityForecastService {
  getAll(): PointsLiabilityForecast[] {
    return storageService.getItem<PointsLiabilityForecast[]>(STORAGE_KEY, INITIAL_LIABILITY_FORECASTS);
  }
}

export const loyaltyPointsLiabilityForecastService = new LoyaltyPointsLiabilityForecastService();
