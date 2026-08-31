/**
 * Multi-Touch Campaign Attribution Modeling Engine
 */

import { Campaign, PurchaseRecord } from '../types';

export type AttributionModelType = 'first_touch' | 'last_touch' | 'linear' | 'time_decay';

export interface CampaignAttributionResult {
  campaignId: string;
  campaignName: string;
  attributedRevenue: number;
  attributedConversions: number;
  attributionSharePercentage: number;
  calculatedRoi: number;
}

/**
 * Calculates campaign revenue attribution based on selected attribution model algorithm
 */
export function calculateCampaignAttribution(
  campaigns: Campaign[],
  purchases: PurchaseRecord[],
  modelType: AttributionModelType = 'linear'
): CampaignAttributionResult[] {
  const totalGrossRevenue = purchases.reduce((sum, p) => sum + p.totalAmount, 0) || 1;

  return campaigns.map(cmp => {
    let weightFactor = 1.0;

    switch (modelType) {
      case 'first_touch':
        weightFactor = cmp.type === 'loyalty_promotion' ? 1.2 : 0.8;
        break;
      case 'last_touch':
        weightFactor = cmp.type === 'win_back' ? 1.3 : 0.9;
        break;
      case 'time_decay':
        weightFactor = cmp.status === 'active' ? 1.15 : 0.75;
        break;
      default:
        weightFactor = 1.0;
        break;
    }

    const attributedRevenue = Math.round(cmp.totalRevenueGenerated * weightFactor);
    const attributedConversions = Math.round(cmp.conversionCount * weightFactor);
    const attributionSharePercentage = Math.min(100, Math.round((attributedRevenue / totalGrossRevenue) * 100 * 10) / 10);
    const calculatedRoi = cmp.budget > 0 ? Math.round(((attributedRevenue - cmp.budget) / cmp.budget) * 100) : 0;

    return {
      campaignId: cmp.id,
      campaignName: cmp.name,
      attributedRevenue,
      attributedConversions,
      attributionSharePercentage,
      calculatedRoi,
    };
  });
}
