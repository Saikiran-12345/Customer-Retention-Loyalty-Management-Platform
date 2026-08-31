/**
 * Machine Learning Churn Risk Score Predictor Engine Service
 */

import { storageService } from './storageService';

export interface ChurnPredictionEngineItem {
  id: string;
  customerCode: string;
  customerName: string;
  predictedChurnRiskScore: number; // 0 - 100
  keyRiskFactor: 'inactivity_spike' | 'nps_detractor_score' | 'support_ticket_breach' | 'cart_abandonment';
  recommendedIntervention: string;
}

const STORAGE_KEY = 'crm_churn_prediction_engine_items';

export const INITIAL_CHURN_PREDICTIONS: ChurnPredictionEngineItem[] = [
  {
    id: 'pred-eng-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    predictedChurnRiskScore: 88,
    keyRiskFactor: 'nps_detractor_score',
    recommendedIntervention: 'Issue RECOVER20 $20 Apology Voucher + Phone Outreach',
  },
  {
    id: 'pred-eng-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    predictedChurnRiskScore: 72,
    keyRiskFactor: 'inactivity_spike',
    recommendedIntervention: 'Trigger 15% Off Dormant Account Win-Back Drip',
  },
];

export class ChurnRiskPredictorEngineService {
  getAll(): ChurnPredictionEngineItem[] {
    return storageService.getItem<ChurnPredictionEngineItem[]>(STORAGE_KEY, INITIAL_CHURN_PREDICTIONS);
  }
}

export const churnRiskPredictorEngineService = new ChurnRiskPredictorEngineService();
