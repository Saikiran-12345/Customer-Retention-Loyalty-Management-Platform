/**
 * LTV / CAC Unit Economics & Payback Analytics Service
 */

import { CustomerLtvPaybackMetrics, calculateCustomerLtvPayback } from '../utils/customerLtvPaybackCalculator';
import { customerService } from './customerService';

export class CustomerLtvPaybackService {
  getAllMetrics(): CustomerLtvPaybackMetrics[] {
    const customers = customerService.getAll();
    return customers.map(c => calculateCustomerLtvPayback(c));
  }

  getTopProfitableCustomers(limit: number = 10): CustomerLtvPaybackMetrics[] {
    return this.getAllMetrics()
      .sort((a, b) => b.ltvToCacRatio - a.ltvToCacRatio)
      .slice(0, limit);
  }
}

export const customerLtvPaybackService = new CustomerLtvPaybackService();
