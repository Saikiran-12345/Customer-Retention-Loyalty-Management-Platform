/**
 * Customer RFM 5-Cluster Segmentation Service
 */

import { classifyCustomerRFMClusters, RFMClusterProfile } from '../utils/customerRFMClusteringEngine';
import { customerService } from './customerService';

export class CustomerRFMClusteringService {
  getClusterProfiles(): RFMClusterProfile[] {
    const customers = customerService.getAll();
    return classifyCustomerRFMClusters(customers);
  }
}

export const customerRFMClusteringService = new CustomerRFMClusteringService();
