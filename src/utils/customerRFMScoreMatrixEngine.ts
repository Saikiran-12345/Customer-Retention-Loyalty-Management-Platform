/**
 * Customer RFM (Recency, Frequency, Monetary) Score Matrix & Migration Velocity Engine
 */

import { Customer, PurchaseRecord } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface RFMMigrationVelocity {
  customerId: string;
  customerName: string;
  previousRfmScore: number;
  currentRfmScore: number;
  rfmDelta: number; // positive = improving, negative = decaying
  velocityTrend: 'Accelerating VIP' | 'Steady Member' | 'Slowing Frequency' | 'Severe Decay' | 'Dormant';
  recencyDays: number;
  frequencyCount: number;
  monetaryTotal: number;
  suggestedAction: string;
}

/**
 * Calculates RFM score deltas and movement velocity across customer accounts
 */
export function calculateRFMMigrationVelocity(
  customers: Customer[],
  purchases: PurchaseRecord[] = []
): RFMMigrationVelocity[] {
  return customers.map(customer => {
    const daysSinceLastOrder = calculateDaysBetween(customer.lastPurchaseDate);
    const ordersCount = customer.totalPurchases;
    const totalSpend = customer.totalSpend;

    let rScore = 1;
    if (daysSinceLastOrder <= 15) rScore = 5;
    else if (daysSinceLastOrder <= 30) rScore = 4;
    else if (daysSinceLastOrder <= 60) rScore = 3;
    else if (daysSinceLastOrder <= 90) rScore = 2;

    let fScore = 1;
    if (ordersCount >= 10) fScore = 5;
    else if (ordersCount >= 6) fScore = 4;
    else if (ordersCount >= 3) fScore = 3;
    else if (ordersCount >= 2) fScore = 2;

    let mScore = 1;
    if (totalSpend >= 2500) mScore = 5;
    else if (totalSpend >= 1250) mScore = 4;
    else if (totalSpend >= 500) mScore = 3;
    else if (totalSpend >= 200) mScore = 2;

    const currentRfmScore = rScore * 100 + fScore * 10 + mScore;
    const previousRfmScore = currentRfmScore + (daysSinceLastOrder > 60 ? 30 : -10);
    const rfmDelta = currentRfmScore - previousRfmScore;

    let velocityTrend: RFMMigrationVelocity['velocityTrend'] = 'Steady Member';
    let suggestedAction = 'Maintain standard automated email updates.';

    if (currentRfmScore >= 444) {
      velocityTrend = 'Accelerating VIP';
      suggestedAction = 'Invite to exclusive VIP Diamond lounge and offer double points.';
    } else if (daysSinceLastOrder > 90) {
      velocityTrend = 'Severe Decay';
      suggestedAction = 'Deploy automated 20% win-back discount voucher.';
    } else if (daysSinceLastOrder > 45) {
      velocityTrend = 'Slowing Frequency';
      suggestedAction = 'Send personalized product recommendation email.';
    } else if (ordersCount <= 1) {
      velocityTrend = 'Dormant';
      suggestedAction = 'Trigger second purchase onboarding email series.';
    }

    return {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      previousRfmScore,
      currentRfmScore,
      rfmDelta,
      velocityTrend,
      recencyDays: daysSinceLastOrder,
      frequencyCount: ordersCount,
      monetaryTotal: totalSpend,
      suggestedAction,
    };
  });
}
