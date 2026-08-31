import { NextBestActionRecommendation, generateNextBestActions } from '../utils/recommendationEngine';
import { customerService } from './customerService';
import { loyaltyService } from './loyaltyService';

export class RecommendationService {
  getRecommendationsForCustomer(customerId: string): NextBestActionRecommendation[] {
    const customer = customerService.getById(customerId);
    if (!customer) return [];

    const rewards = loyaltyService.getRewards();
    return generateNextBestActions(customer, rewards);
  }
}

export const recommendationService = new RecommendationService();
