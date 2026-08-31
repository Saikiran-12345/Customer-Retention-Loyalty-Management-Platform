/**
 * Campaign Return on Investment (ROI) & Financial Performance Service
 */

import { calculateCampaignRoiMetrics, CampaignRoiMetrics } from '../utils/campaignRoiAnalyticsEngine';
import { campaignService } from './campaignService';

export class CampaignRoiCalculatorService {
  getCampaignRoiReports(): CampaignRoiMetrics[] {
    const campaigns = campaignService.getAll();
    return calculateCampaignRoiMetrics(campaigns);
  }
}

export const campaignRoiCalculatorService = new CampaignRoiCalculatorService();
