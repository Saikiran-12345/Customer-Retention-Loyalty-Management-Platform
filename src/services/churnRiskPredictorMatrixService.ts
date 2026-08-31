/**
 * Machine Learning Churn Risk Score Predictor Matrix Service
 */

import { storageService } from './storageService';

export interface ChurnPredictorMatrixItem {
  id: string;
  customerCode: string;
  customerName: string;
  churnRiskScore: number;
  primaryRiskDriver: string;
  recommendedPlaybook: string;
}

const STORAGE_KEY = 'crm_churn_predictor_matrix_items';

export const INITIAL_CHURN_PREDICTOR_MATRIX_ITEMS: ChurnPredictorMatrixItem[] = [
  {
    id: 'ch-prd-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    churnRiskScore: 88,
    primaryRiskDriver: 'Detractor NPS Rating & Open SLA Ticket',
    recommendedPlaybook: 'VIP Executive Outreach & $50 Gift Voucher',
  },
  {
    id: 'ch-prd-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    churnRiskScore: 74,
    primaryRiskDriver: '60+ Days Inactivity Window',
    recommendedPlaybook: 'Automated 20% Off Win-Back Coupon Sequence',
  },
];

export class ChurnRiskPredictorMatrixService {
  getAll(): ChurnPredictorMatrixItem[] {
    return storageService.getItem<ChurnPredictorMatrixItem[]>(STORAGE_KEY, INITIAL_CHURN_PREDICTOR_MATRIX_ITEMS);
  }
}

export const churnRiskPredictorMatrixService = new ChurnRiskPredictorMatrixService();
