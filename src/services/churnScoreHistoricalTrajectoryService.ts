/**
 * Historical Churn Score Monthly Trajectory Matrix Service
 */

import { storageService } from './storageService';

export interface ChurnTrajectoryHistoryPoint {
  id: string;
  customerCode: string;
  customerName: string;
  month3Score: number;
  month2Score: number;
  month1Score: number;
  currentMonthScore: number;
  trajectoryTrend: 'deteriorating_risk' | 'improving' | 'stable';
}

const STORAGE_KEY = 'crm_churn_trajectory_history';

export const INITIAL_TRAJECTORY_POINTS: ChurnTrajectoryHistoryPoint[] = [
  {
    id: 'traj-hist-1',
    customerCode: 'CUST-1004',
    customerName: 'Marcus Vance',
    month3Score: 35,
    month2Score: 50,
    month1Score: 68,
    currentMonthScore: 82,
    trajectoryTrend: 'deteriorating_risk',
  },
  {
    id: 'traj-hist-2',
    customerCode: 'CUST-1001',
    customerName: 'Sarah Jenkins',
    month3Score: 25,
    month2Score: 20,
    month1Score: 18,
    currentMonthScore: 12,
    trajectoryTrend: 'improving',
  },
];

export class ChurnScoreHistoricalTrajectoryService {
  getAll(): ChurnTrajectoryHistoryPoint[] {
    return storageService.getItem<ChurnTrajectoryHistoryPoint[]>(STORAGE_KEY, INITIAL_TRAJECTORY_POINTS);
  }
}

export const churnScoreHistoricalTrajectoryService = new ChurnScoreHistoricalTrajectoryService();
