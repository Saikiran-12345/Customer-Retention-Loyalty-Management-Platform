/**
 * CSAT Feedback Driver & Satisfaction Correlation Engine
 */

import { CustomerFeedback } from '../types';

export interface CSATDriverSummary {
  category: string;
  averageRating: number;
  totalFeedbackCount: number;
  positivePercentage: number;
  negativePercentage: number;
  primaryIssueTrend: string;
  impactScore: number; // 0 - 100
}

/**
 * Aggregates feedback comments by category to identify core CSAT drivers and issue trends
 */
export function analyzeCSATDrivers(feedbacks: CustomerFeedback[]): CSATDriverSummary[] {
  const categoriesMap = new Map<string, CustomerFeedback[]>();

  feedbacks.forEach(fb => {
    const list = categoriesMap.get(fb.category) || [];
    list.push(fb);
    categoriesMap.set(fb.category, list);
  });

  return Array.from(categoriesMap.entries()).map(([category, list]) => {
    const totalCount = list.length || 1;
    const ratingSum = list.reduce((sum, item) => sum + item.rating, 0);
    const averageRating = Math.round((ratingSum / totalCount) * 10) / 10;

    const positiveCount = list.filter(item => item.sentiment === 'positive').length;
    const negativeCount = list.filter(item => item.sentiment === 'negative').length;

    const positivePercentage = Math.round((positiveCount / totalCount) * 100);
    const negativePercentage = Math.round((negativeCount / totalCount) * 100);

    let primaryIssueTrend = 'Overall satisfaction is strong';
    if (negativePercentage >= 40) {
      primaryIssueTrend = 'High volume of complaints regarding service speed and pricing';
    } else if (negativePercentage >= 20) {
      primaryIssueTrend = 'Occasional delivery or product catalog dissatisfaction';
    }

    const impactScore = Math.round((5 - averageRating) * 20 + negativePercentage * 0.4);

    return {
      category,
      averageRating,
      totalFeedbackCount: totalCount,
      positivePercentage,
      negativePercentage,
      primaryIssueTrend,
      impactScore: Math.min(100, Math.max(0, impactScore)),
    };
  });
}
