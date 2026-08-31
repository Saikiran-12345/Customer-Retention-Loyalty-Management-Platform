/**
 * RFM (Recency, Frequency, Monetary) Customer Segmentation & Analytics Engine
 */

import { Customer, PurchaseRecord } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface RFMScore {
  customerId: string;
  customerName: string;
  recencyScore: number; // 1 to 5 (5 is most recent)
  frequencyScore: number; // 1 to 5 (5 is most frequent)
  monetaryScore: number; // 1 to 5 (5 is highest spend)
  combinedRfmScore: number;
  rfmSegmentLabel: 'Champions' | 'Loyal Customers' | 'Potential Loyalists' | 'Recent Customers' | 'At Risk' | 'Cant Lose Them' | 'Hibernating' | 'Lost';
}

export interface RFMDistributionSummary {
  championsCount: number;
  loyalCount: number;
  potentialLoyalistsCount: number;
  recentCount: number;
  atRiskCount: number;
  cantLoseCount: number;
  hibernatingCount: number;
  lostCount: number;
}

/**
 * Calculates 5-point quintile RFM scores for all customers
 */
export function calculateRFMScores(
  customers: Customer[],
  purchases: PurchaseRecord[]
): RFMScore[] {
  if (!customers || customers.length === 0) return [];

  const recencies = customers.map(c => calculateDaysBetween(c.lastPurchaseDate));
  const frequencies = customers.map(c => c.totalPurchases);
  const monetaries = customers.map(c => c.totalSpend);

  // Helper to compute quintile score 1-5
  const getScore = (value: number, array: number[], isAscendingBest: boolean): number => {
    const sorted = [...array].sort((a, b) => a - b);
    const pos = sorted.indexOf(value);
    const pct = pos / (sorted.length || 1);
    let rank = Math.ceil(pct * 5);
    rank = Math.max(1, Math.min(5, rank));
    return isAscendingBest ? rank : 6 - rank;
  };

  return customers.map((customer, idx) => {
    const rScore = getScore(recencies[idx], recencies, false); // Lower days = better R
    const fScore = getScore(frequencies[idx], frequencies, true); // Higher count = better F
    const mScore = getScore(monetaries[idx], monetaries, true); // Higher spend = better M

    const combinedRfmScore = rScore * 100 + fScore * 10 + mScore;

    let rfmSegmentLabel: RFMScore['rfmSegmentLabel'] = 'Hibernating';
    if (rScore >= 4 && fScore >= 4 && mScore >= 4) {
      rfmSegmentLabel = 'Champions';
    } else if (rScore >= 3 && fScore >= 3) {
      rfmSegmentLabel = 'Loyal Customers';
    } else if (rScore >= 4 && fScore <= 2) {
      rfmSegmentLabel = 'Recent Customers';
    } else if (rScore <= 2 && fScore >= 4 && mScore >= 4) {
      rfmSegmentLabel = 'Cant Lose Them';
    } else if (rScore <= 2 && fScore >= 3) {
      rfmSegmentLabel = 'At Risk';
    } else if (rScore <= 1 && fScore <= 2) {
      rfmSegmentLabel = 'Lost';
    } else if (rScore >= 3 && fScore <= 3) {
      rfmSegmentLabel = 'Potential Loyalists';
    }

    return {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      recencyScore: rScore,
      frequencyScore: fScore,
      monetaryScore: mScore,
      combinedRfmScore,
      rfmSegmentLabel,
    };
  });
}

/**
 * Returns summary distribution across RFM segments
 */
export function calculateRFMDistribution(scores: RFMScore[]): RFMDistributionSummary {
  const summary: RFMDistributionSummary = {
    championsCount: 0,
    loyalCount: 0,
    potentialLoyalistsCount: 0,
    recentCount: 0,
    atRiskCount: 0,
    cantLoseCount: 0,
    hibernatingCount: 0,
    lostCount: 0,
  };

  scores.forEach(s => {
    switch (s.rfmSegmentLabel) {
      case 'Champions':
        summary.championsCount++;
        break;
      case 'Loyal Customers':
        summary.loyalCount++;
        break;
      case 'Potential Loyalists':
        summary.potentialLoyalistsCount++;
        break;
      case 'Recent Customers':
        summary.recentCount++;
        break;
      case 'At Risk':
        summary.atRiskCount++;
        break;
      case 'Cant Lose Them':
        summary.cantLoseCount++;
        break;
      case 'Lost':
        summary.lostCount++;
        break;
      default:
        summary.hibernatingCount++;
        break;
    }
  });

  return summary;
}
