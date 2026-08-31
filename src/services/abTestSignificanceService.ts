/**
 * Statistical Significance Service
 */

import { calculateAbTestSignificance, StatisticalSignificanceResult } from '../utils/abTestSignificanceEngine';

export class AbTestSignificanceService {
  getSignificanceResults(): StatisticalSignificanceResult[] {
    return calculateAbTestSignificance();
  }
}

export const abTestSignificanceService = new AbTestSignificanceService();
