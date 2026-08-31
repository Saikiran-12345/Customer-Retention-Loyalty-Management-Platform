/**
 * 90-Day Loyalty Points Expiration Forecast Model
 */

import { Customer } from '../types';

export interface PointsExpiryForecastItem {
  customerId: string;
  customerName: string;
  pointsExpiring30Days: number;
  pointsExpiring60Days: number;
  pointsExpiring90Days: number;
  totalExpiringPoints: number;
  warningStatus: 'Critical Expiry Alert' | 'Upcoming Expiry' | 'Safe Balance';
  recommendedReminderAction: string;
}

/**
 * Calculates 30, 60, and 90-day expiring points forecasts per customer account
 */
export function calculatePointsExpiryForecast(customers: Customer[]): PointsExpiryForecastItem[] {
  return customers.map(c => {
    const totalPoints = c.loyaltyPoints;

    let pointsExpiring30Days = 0;
    let pointsExpiring60Days = 0;
    let pointsExpiring90Days = 0;

    if (totalPoints >= 500) {
      pointsExpiring30Days = Math.round(totalPoints * 0.25);
      pointsExpiring60Days = Math.round(totalPoints * 0.15);
      pointsExpiring90Days = Math.round(totalPoints * 0.10);
    } else if (totalPoints >= 200) {
      pointsExpiring60Days = Math.round(totalPoints * 0.20);
      pointsExpiring90Days = Math.round(totalPoints * 0.15);
    }

    const totalExpiring = pointsExpiring30Days + pointsExpiring60Days + pointsExpiring90Days;

    let warningStatus: PointsExpiryForecastItem['warningStatus'] = 'Safe Balance';
    let recommendedReminderAction = 'No immediate expiration action required.';

    if (pointsExpiring30Days >= 200) {
      warningStatus = 'Critical Expiry Alert';
      recommendedReminderAction = `Dispatch urgent email: ${pointsExpiring30Days} points expire in 30 days!`;
    } else if (totalExpiring > 0) {
      warningStatus = 'Upcoming Expiry';
      recommendedReminderAction = `Send monthly digest reminder: ${totalExpiring} points expiring soon.`;
    }

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      pointsExpiring30Days,
      pointsExpiring60Days,
      pointsExpiring90Days,
      totalExpiringPoints: totalExpiring,
      warningStatus,
      recommendedReminderAction,
    };
  });
}
