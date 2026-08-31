/**
 * Cohort Retention Matrix Analytics Service
 */

import { generateMonthlyCohortRetentionMatrix, CohortMonthRow } from '../utils/cohortRetentionEngine';

export class CohortRetentionService {
  getCohortMatrix(): CohortMonthRow[] {
    return generateMonthlyCohortRetentionMatrix();
  }
}

export const cohortRetentionService = new CohortRetentionService();
