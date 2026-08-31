/**
 * Churn Risk Assessment & Probability Modeling Service
 */

import { storageService } from './storageService';
import { Customer } from '../types';
import { predictCustomerChurn, ChurnPredictionModel } from '../utils/churnPredictionEngine';

export class CustomerRiskModelService {
  predictRiskForCustomer(customer: Customer): ChurnPredictionModel {
    return predictCustomerChurn(customer);
  }

  getHighRiskCustomers(customers: Customer[]): ChurnPredictionModel[] {
    return customers
      .map(c => predictCustomerChurn(c))
      .filter(p => p.riskSeverity === 'high' || p.riskSeverity === 'critical')
      .sort((a, b) => b.churnProbability - a.churnProbability);
  }
}

export const customerRiskModelService = new CustomerRiskModelService();
