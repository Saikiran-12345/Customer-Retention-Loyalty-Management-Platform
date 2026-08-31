import { CustomerLtvMetrics, calculateCustomerLtv } from '../utils/customerLtvCalculator';
import { customerService } from './customerService';
import { purchaseService } from './purchaseService';

export class CustomerLtvService {
  getLtvMetricsForCustomer(customerId: string): CustomerLtvMetrics | null {
    const customer = customerService.getById(customerId);
    if (!customer) return null;

    const orders = purchaseService.getByCustomerId(customerId);
    return calculateCustomerLtv(customer, orders);
  }

  getAllLtvMetrics(): CustomerLtvMetrics[] {
    const customers = customerService.getAll();
    return customers.map(c => {
      const orders = purchaseService.getByCustomerId(c.id);
      return calculateCustomerLtv(c, orders);
    });
  }

  getTopLtvCustomers(limit: number = 10): CustomerLtvMetrics[] {
    const all = this.getAllLtvMetrics();
    return all.sort((a, b) => b.predictedLtv3Years - a.predictedLtv3Years).slice(0, limit);
  }
}

export const customerLtvService = new CustomerLtvService();
