/**
 * Points Expiration Forecast & Reminder Service
 */

import { calculatePointsExpiryForecast, PointsExpiryForecastItem } from '../utils/pointsExpiryForecastCalculator';
import { customerService } from './customerService';

export class LoyaltyPointExpirerService {
  getExpiryForecasts(): PointsExpiryForecastItem[] {
    const customers = customerService.getAll();
    return calculatePointsExpiryForecast(customers);
  }

  getCriticalExpiryAccounts(): PointsExpiryForecastItem[] {
    return this.getExpiryForecasts().filter(f => f.warningStatus === 'Critical Expiry Alert');
  }
}

export const loyaltyPointExpirerService = new LoyaltyPointExpirerService();
