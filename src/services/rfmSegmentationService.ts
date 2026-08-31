import { AdvancedRFMAnalysis, calculateAdvancedRFMAnalysis } from '../utils/rfmSegmentationEngine';
import { customerService } from './customerService';
import { purchaseService } from './purchaseService';

export class RfmSegmentationService {
  getAnalysis(): AdvancedRFMAnalysis {
    const customers = customerService.getAll();
    const purchases = purchaseService.getAll();
    return calculateAdvancedRFMAnalysis(customers, purchases);
  }
}

export const rfmSegmentationService = new RfmSegmentationService();
