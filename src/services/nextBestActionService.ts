/**
 * Customer Next-Best-Action Service
 */

import { generateNextBestActions, NextBestRecommendation } from '../utils/nextBestActionEngine';
import { customerService } from './customerService';

export class NextBestActionService {
  getRecommendations(): NextBestRecommendation[] {
    const customers = customerService.getAll();
    return generateNextBestActions(customers);
  }
}

export const nextBestActionService = new NextBestActionService();
