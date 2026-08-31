import { CampaignAttributionResult, AttributionModelType, calculateCampaignAttribution } from '../utils/campaignAttributionEngine';
import { campaignService } from './campaignService';
import { purchaseService } from './purchaseService';

export class CampaignAttributionService {
  getAttribution(modelType: AttributionModelType = 'linear'): CampaignAttributionResult[] {
    const campaigns = campaignService.getAll();
    const purchases = purchaseService.getAll();
    return calculateCampaignAttribution(campaigns, purchases, modelType);
  }
}

export const campaignAttributionService = new CampaignAttributionService();
