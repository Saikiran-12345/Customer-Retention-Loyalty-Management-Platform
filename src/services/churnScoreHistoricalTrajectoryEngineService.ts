/**
 * Churn Score Trajectory Historical Trend Engine Service
 */

import { storageService } from './storageService';

export interface ChurnTrajectoryEngineRecord {
  id: string;
  customerCode: string;
  customerName: string;
  churnRiskScoreMonth1: number;
  churnRiskScoreMonth2: number;
  churnRiskScoreCurrent: number;
  riskTrajectoryDirection: 'deteriorating_risk' | 'improving_stability' | 'stable';
  assignedInterventionPlaybook: string;
}

const STORAGE_KEY = 'crm_churn_trajectory_engine_records';

export const INITIAL_TRAJECTORY_ENGINE_RECORDS: ChurnTrajectoryEngineRecord[] = [
  {
    id: 'trj-eng-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    churnRiskScoreMonth1: 45,
    churnRiskScoreMonth2: 68,
    churnRiskScoreCurrent: 88,
    riskTrajectoryDirection: 'deteriorating_risk',
    assignedInterventionPlaybook: 'VIP Executive Outreach & $50 Gift Voucher',
  },
  {
    id: 'trj-eng-2',
    customerCode: 'CUST-1002',
    customerName: 'Michael Chen',
    churnRiskScoreMonth1: 82,
    churnRiskScoreMonth2: 78,
    churnRiskScoreCurrent: 74,
    riskTrajectoryDirection: 'improving_stability',
    assignedInterventionPlaybook: 'Automated 20% Off Win-Back Coupon Sequence',
  },
];

export class ChurnScoreHistoricalTrajectoryEngineService {
  getAll(): ChurnTrajectoryEngineRecord[] {
    return storageService.getItem<ChurnTrajectoryEngineRecord[]>(STORAGE_KEY, INITIAL_TRAJECTORY_ENGINE_RECORDS);
  }
}

export const churnScoreHistoricalTrajectoryEngineService = new ChurnScoreHistoricalTrajectoryEngineService();
