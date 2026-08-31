/**
 * Advanced Multi-Axis RFM (Recency, Frequency, Monetary) Matrix Segmentation Engine
 */

import { Customer, PurchaseRecord } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface RFMMatrixCell {
  recencyScore: number; // 1 to 5
  frequencyScore: number; // 1 to 5
  segmentLabel: string;
  description: string;
  customerCount: number;
  totalRevenue: number;
  actionRecommendation: string;
}

export interface AdvancedRFMAnalysis {
  scores: Array<{
    customerId: string;
    customerName: string;
    rScore: number;
    fScore: number;
    mScore: number;
    compositeScore: number;
    segmentName: string;
  }>;
  matrixCells: RFMMatrixCell[];
  averageRecencyDays: number;
  averageFrequencyOrders: number;
  averageMonetarySpend: number;
}

/**
 * Calculates 5x5 RFM grid matrix distribution and customer rankings
 */
export function calculateAdvancedRFMAnalysis(
  customers: Customer[],
  purchases: PurchaseRecord[]
): AdvancedRFMAnalysis {
  if (!customers || customers.length === 0) {
    return {
      scores: [],
      matrixCells: [],
      averageRecencyDays: 0,
      averageFrequencyOrders: 0,
      averageMonetarySpend: 0,
    };
  }

  const recencyValues = customers.map(c => calculateDaysBetween(c.lastPurchaseDate));
  const frequencyValues = customers.map(c => c.totalPurchases);
  const monetaryValues = customers.map(c => c.totalSpend);

  const avgRec = recencyValues.reduce((s, v) => s + v, 0) / customers.length;
  const avgFreq = frequencyValues.reduce((s, v) => s + v, 0) / customers.length;
  const avgMon = monetaryValues.reduce((s, v) => s + v, 0) / customers.length;

  const scoreMap = new Map<string, { count: number; spend: number }>();

  const scores = customers.map((c, idx) => {
    const daysSince = recencyValues[idx];
    const ordersCount = frequencyValues[idx];
    const spendAmount = monetaryValues[idx];

    let rScore = 1;
    if (daysSince <= 14) rScore = 5;
    else if (daysSince <= 30) rScore = 4;
    else if (daysSince <= 60) rScore = 3;
    else if (daysSince <= 90) rScore = 2;

    let fScore = 1;
    if (ordersCount >= 15) fScore = 5;
    else if (ordersCount >= 8) fScore = 4;
    else if (ordersCount >= 4) fScore = 3;
    else if (ordersCount >= 2) fScore = 2;

    let mScore = 1;
    if (spendAmount >= 3000) mScore = 5;
    else if (spendAmount >= 1500) mScore = 4;
    else if (spendAmount >= 500) mScore = 3;
    else if (spendAmount >= 200) mScore = 2;

    const cellKey = `${rScore}-${fScore}`;
    const existing = scoreMap.get(cellKey) || { count: 0, spend: 0 };
    scoreMap.set(cellKey, { count: existing.count + 1, spend: existing.spend + spendAmount });

    let segmentName = 'General Customer';
    if (rScore >= 4 && fScore >= 4) segmentName = 'Champions';
    else if (rScore >= 3 && fScore >= 3) segmentName = 'Loyal Members';
    else if (rScore >= 4 && fScore <= 2) segmentName = 'New Buyers';
    else if (rScore <= 2 && fScore >= 4) segmentName = 'Cannot Lose Them';
    else if (rScore <= 2 && fScore <= 2) segmentName = 'At Risk / Churned';

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      rScore,
      fScore,
      mScore,
      compositeScore: rScore * 100 + fScore * 10 + mScore,
      segmentName,
    };
  });

  const matrixCells: RFMMatrixCell[] = [];
  for (let r = 5; r >= 1; r--) {
    for (let f = 1; f <= 5; f++) {
      const key = `${r}-${f}`;
      const cellData = scoreMap.get(key) || { count: 0, spend: 0 };

      let segmentLabel = 'Regular';
      let actionRecommendation = 'Maintain standard engagement';
      if (r >= 4 && f >= 4) {
        segmentLabel = 'Champions';
        actionRecommendation = 'Reward with exclusive VIP perks and early access';
      } else if (r <= 2 && f >= 4) {
        segmentLabel = 'At Risk Heavy Buyer';
        actionRecommendation = 'Immediate phone outreach & 20% win-back voucher';
      } else if (r <= 2 && f <= 2) {
        segmentLabel = 'Dormant';
        actionRecommendation = 'Automated re-engagement email sequence';
      }

      matrixCells.push({
        recencyScore: r,
        frequencyScore: f,
        segmentLabel,
        description: `R=${r}, F=${f}`,
        customerCount: cellData.count,
        totalRevenue: cellData.spend,
        actionRecommendation,
      });
    }
  }

  return {
    scores,
    matrixCells,
    averageRecencyDays: Math.round(avgRec),
    averageFrequencyOrders: Math.round(avgFreq * 10) / 10,
    averageMonetarySpend: Math.round(avgMon),
  };
}
