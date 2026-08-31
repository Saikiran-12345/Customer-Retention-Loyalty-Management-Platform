/**
 * Support SLA First Response Compliance Calculator Engine
 */

import { ResponseTimeBenchmarkItem } from '../services/supportResponseTimeBenchmarkService';

export interface SlaResponseEvaluation {
  channelName: string;
  responseVarianceSeconds: number;
  complianceRating: 'Optimal' | 'Warning' | 'Breach Risk';
}

/**
 * Calculates response time variances against SLA targets
 */
export function calculateResponseTimeVariances(items: ResponseTimeBenchmarkItem[]): SlaResponseEvaluation[] {
  return items.map(item => {
    const variance = item.averageFirstResponseTimeSeconds - item.slaTargetResponseTimeSeconds;

    let complianceRating: SlaResponseEvaluation['complianceRating'] = 'Optimal';
    if (variance > 0) complianceRating = 'Breach Risk';
    else if (variance > -10) complianceRating = 'Warning';

    return {
      channelName: item.channelName,
      responseVarianceSeconds: variance,
      complianceRating,
    };
  });
}
