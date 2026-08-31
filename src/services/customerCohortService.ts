import { CohortLtvProjection, calculateCohortLtvProjections } from '../utils/cohortAnalyzer';
import { customerService } from './customerService';
import { purchaseService } from './purchaseService';

export class CustomerCohortService {
  getCohortProjections(): CohortLtvProjection[] {
    const customers = customerService.getAll();
    const purchases = purchaseService.getAll();
    return calculateCohortLtvProjections(customers, purchases);
  }
}

export const customerCohortService = new CustomerCohortService();
