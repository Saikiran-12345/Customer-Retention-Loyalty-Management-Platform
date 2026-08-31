/**
 * Net Promoter Score (NPS) and CSAT utility functions
 */

import { CustomerFeedback, NPSBreakdown } from '../types';

/**
 * Calculates NPS breakdown and net score from a list of feedback records
 */
export function calculateNPS(feedbacks: CustomerFeedback[]): NPSBreakdown {
  if (!feedbacks || feedbacks.length === 0) {
    return { promotersCount: 0, passivesCount: 0, detractorsCount: 0, npsScore: 0 };
  }

  let promoters = 0;
  let passives = 0;
  let detractors = 0;

  feedbacks.forEach(item => {
    // If rating exists on scale 1-5, map to 0-10 or use rating directly
    const score = item.npsScore !== undefined ? item.npsScore : Math.round((item.rating / 5) * 10);
    if (score >= 9) {
      promoters++;
    } else if (score >= 7) {
      passives++;
    } else {
      detractors++;
    }
  });

  const total = feedbacks.length;
  const promoterPct = (promoters / total) * 100;
  const detractorPct = (detractors / total) * 100;
  const npsScore = Math.round(promoterPct - detractorPct);

  return {
    promotersCount: promoters,
    passivesCount: passives,
    detractorsCount: detractors,
    npsScore,
  };
}

/**
 * Classify single rating or NPS score into sentiment category
 */
export function classifyNpsCategory(score: number): 'Promoter' | 'Passive' | 'Detractor' {
  if (score >= 9) return 'Promoter';
  if (score >= 7) return 'Passive';
  return 'Detractor';
}
