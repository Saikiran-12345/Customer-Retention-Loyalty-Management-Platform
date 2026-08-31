/**
 * CAC Payback Period & LTV Service
 */

import { calculateCacLtvPaybackMatrix, CacLtvPaybackItem } from '../utils/cohortLtvPaybackEngine';

export class CohortLtvPaybackService {
  getPaybackMatrix(): CacLtvPaybackItem[] {
    return calculateCacLtvPaybackMatrix();
  }
}

export const cohortLtvPaybackService = new CohortLtvPaybackService();
