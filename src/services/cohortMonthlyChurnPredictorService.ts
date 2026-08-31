/**
 * Monthly Cohort Churn & Retention Predictor Service
 */

import { predictCohortRetentionDecay, CohortChurnPredictionPoint } from '../utils/cohortMonthlyChurnEngine';

export class CohortMonthlyChurnPredictorService {
  getPredictions(): CohortChurnPredictionPoint[] {
    return predictCohortRetentionDecay();
  }
}

export const cohortMonthlyChurnPredictorService = new CohortMonthlyChurnPredictorService();
