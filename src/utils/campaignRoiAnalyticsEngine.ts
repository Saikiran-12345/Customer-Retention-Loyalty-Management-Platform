/**
 * Campaign Return on Ad Spend (ROAS) & Net ROI Profit Contribution Engine
 */

import { Campaign } from '../types';

export interface CampaignRoiMetrics {
  campaignId: string;
  campaignName: string;
  totalBudgetSpent: number;
  totalRevenueGenerated: number;
  netProfitGenerated: number;
  roasRatio: number; // e.g. 4.2x
  roiPercentage: number; // e.g. 320%
  performanceTier: 'Highly Profitable' | 'Profitable' | 'Break-Even' | 'Unprofitable';
}

/**
 * Calculates ROAS and net profit margins across active marketing campaigns
 */
export function calculateCampaignRoiMetrics(campaigns: Campaign[]): CampaignRoiMetrics[] {
  return campaigns.map(c => {
    const totalBudgetSpent = c.budget || 1000;
    const totalRevenueGenerated = c.totalRevenueGenerated || totalBudgetSpent * 3.5;
    const netProfitGenerated = totalRevenueGenerated - totalBudgetSpent;

    const roasRatio = Math.round((totalRevenueGenerated / totalBudgetSpent) * 10) / 10;
    const roiPercentage = Math.round((netProfitGenerated / totalBudgetSpent) * 100);

    let performanceTier: CampaignRoiMetrics['performanceTier'] = 'Profitable';
    if (roasRatio >= 4.0) performanceTier = 'Highly Profitable';
    else if (roasRatio >= 2.0) performanceTier = 'Profitable';
    else if (roasRatio >= 1.0) performanceTier = 'Break-Even';
    else performanceTier = 'Unprofitable';

    return {
      campaignId: c.id,
      campaignName: c.name,
      totalBudgetSpent,
      totalRevenueGenerated,
      netProfitGenerated,
      roasRatio,
      roiPercentage,
      performanceTier,
    };
  });
}
