/**
 * Customer Churn Risk Index Trend Service
 */

import { calculateChurnRiskTrends, ChurnTrendPoint } from '../utils/churnScoreTrendEngine';

export class ChurnScoreTrendService {
  getTrends(): ChurnTrendPoint[] {
    return calculateChurnRiskTrends();
  }
}

export const churnScoreTrendService = new ChurnScoreTrendService();
