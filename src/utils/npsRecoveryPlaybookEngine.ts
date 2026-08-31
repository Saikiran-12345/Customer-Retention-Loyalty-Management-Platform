/**
 * NPS Detractor Recovery Action Engine
 */

import { NpsPlaybookRule } from '../services/npsRecoveryPlaybookService';

export interface NpsActionDecision {
  npsScore: number;
  npsCategory: 'Detractor' | 'Passive' | 'Promoter';
  matchedPlaybookTitle: string;
  recommendedIncentivePoints: number;
}

/**
 * Maps raw NPS survey scores (0-10) to recovery playbooks
 */
export function evaluateNpsAction(score: number, playbooks: NpsPlaybookRule[]): NpsActionDecision {
  let npsCategory: NpsActionDecision['npsCategory'] = 'Passive';
  if (score <= 6) npsCategory = 'Detractor';
  else if (score >= 9) npsCategory = 'Promoter';

  const matched = playbooks.find(p => p.npsRange.includes(npsCategory)) || playbooks[0];

  return {
    npsScore: score,
    npsCategory,
    matchedPlaybookTitle: matched ? matched.playbookTitle : 'Standard Follow-up',
    recommendedIncentivePoints: matched ? matched.incentivePoints : 100,
  };
}
