/**
 * K-Means Style Customer RFM Clustering & Segment Classifier Engine
 */

import { Customer } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface RFMClusterProfile {
  clusterId: string;
  clusterName: 'Champions' | 'Loyal High Value' | 'Promising New' | 'At-Risk Declining' | 'Lost Dormant';
  memberCount: number;
  averageRecencyDays: number;
  averageFrequency: number;
  averageSpend: number;
  recommendedMarketingAction: string;
}

/**
 * Classifies customer accounts into 5 distinct RFM clusters
 */
export function classifyCustomerRFMClusters(customers: Customer[]): RFMClusterProfile[] {
  const clusters: Record<string, Customer[]> = {
    'Champions': [],
    'Loyal High Value': [],
    'Promising New': [],
    'At-Risk Declining': [],
    'Lost Dormant': [],
  };

  customers.forEach(c => {
    const days = calculateDaysBetween(c.lastPurchaseDate);
    const count = c.totalPurchases;
    const spend = c.totalSpend;

    if (days <= 30 && count >= 5 && spend >= 1500) {
      clusters['Champions'].push(c);
    } else if (count >= 3 && spend >= 800) {
      clusters['Loyal High Value'].push(c);
    } else if (days <= 45 && count <= 2) {
      clusters['Promising New'].push(c);
    } else if (days > 45 && days <= 120) {
      clusters['At-Risk Declining'].push(c);
    } else {
      clusters['Lost Dormant'].push(c);
    }
  });

  return Object.entries(clusters).map(([name, list], index) => {
    const totalCount = list.length;
    const avgRecency = totalCount > 0 ? Math.round(list.reduce((sum, item) => sum + calculateDaysBetween(item.lastPurchaseDate), 0) / totalCount) : 0;
    const avgFreq = totalCount > 0 ? Math.round((list.reduce((sum, item) => sum + item.totalPurchases, 0) / totalCount) * 10) / 10 : 0;
    const avgSpend = totalCount > 0 ? Math.round(list.reduce((sum, item) => sum + item.totalSpend, 0) / totalCount) : 0;

    let recommendedMarketingAction = 'Standard automated updates.';
    if (name === 'Champions') recommendedMarketingAction = 'Reward with VIP Diamond lounge access & early product releases.';
    else if (name === 'Loyal High Value') recommendedMarketingAction = 'Upsell higher-margin product bundles & 1.5x points.';
    else if (name === 'Promising New') recommendedMarketingAction = 'Onboard with second-order discount incentive email.';
    else if (name === 'At-Risk Declining') recommendedMarketingAction = 'Re-engage with $15 win-back discount voucher.';
    else if (name === 'Lost Dormant') recommendedMarketingAction = 'Run automated re-activation survey campaign.';

    return {
      clusterId: `cluster-${index + 1}`,
      clusterName: name as any,
      memberCount: totalCount,
      averageRecencyDays: avgRecency,
      averageFrequency: avgFreq,
      averageSpend: avgSpend,
      recommendedMarketingAction,
    };
  });
}
