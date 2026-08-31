import { describe, it, expect } from 'vitest';
import { cohortRetentionService } from '../services/cohortRetentionService';

describe('Cohort Retention Service Unit Tests', () => {
  it('fetches monthly cohort retention matrix', () => {
    const matrix = cohortRetentionService.getCohortMatrix();
    expect(matrix.length).toBeGreaterThan(0);
    matrix.forEach(r => {
      expect(r.cohortMonth).toBeDefined();
      expect(r.month0RetentionPct).toBe(100);
    });
  });
});
