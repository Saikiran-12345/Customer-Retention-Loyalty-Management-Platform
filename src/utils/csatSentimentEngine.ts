/**
 * CSAT & NPS Feedback Sentiment Keyword Analyzer Engine
 */

import { CustomerFeedback, SentimentType } from '../types';

export interface SentimentAnalysisReport {
  totalAnalyzed: number;
  positivePct: number;
  neutralPct: number;
  negativePct: number;
  topPositiveKeywords: Array<{ word: string; count: number }>;
  topNegativeKeywords: Array<{ word: string; count: number }>;
  overallSentimentScore: number; // -100 to +100
}

const POSITIVE_DICTIONARY = ['great', 'fast', 'excellent', 'love', 'rewarding', 'perks', 'good', 'super', 'express', 'helpful'];
const NEGATIVE_DICTIONARY = ['slow', 'delay', 'expensive', 'poor', 'issue', 'bad', 'problem', 'complaint', 'increase', 'prices'];

/**
 * Analyzes customer feedback text comments for sentiment keywords
 */
export function analyzeFeedbackSentiment(feedbacks: CustomerFeedback[]): SentimentAnalysisReport {
  if (!feedbacks || feedbacks.length === 0) {
    return {
      totalAnalyzed: 0,
      positivePct: 0,
      neutralPct: 0,
      negativePct: 0,
      topPositiveKeywords: [],
      topNegativeKeywords: [],
      overallSentimentScore: 0,
    };
  }

  const positiveWordCount = new Map<string, number>();
  const negativeWordCount = new Map<string, number>();

  let posCount = 0;
  let neuCount = 0;
  let negCount = 0;

  feedbacks.forEach(item => {
    if (item.sentiment === 'positive') posCount++;
    else if (item.sentiment === 'negative') negCount++;
    else neuCount++;

    const text = item.comments.toLowerCase();
    const words = text.split(/\W+/);

    words.forEach(word => {
      if (POSITIVE_DICTIONARY.includes(word)) {
        positiveWordCount.set(word, (positiveWordCount.get(word) || 0) + 1);
      }
      if (NEGATIVE_DICTIONARY.includes(word)) {
        negativeWordCount.set(word, (negativeWordCount.get(word) || 0) + 1);
      }
    });
  });

  const total = feedbacks.length;
  const positivePct = Math.round((posCount / total) * 100);
  const neutralPct = Math.round((neuCount / total) * 100);
  const negativePct = Math.round((negCount / total) * 100);
  const overallSentimentScore = positivePct - negativePct;

  const topPositiveKeywords = Array.from(positiveWordCount.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);

  const topNegativeKeywords = Array.from(negativeWordCount.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalAnalyzed: total,
    positivePct,
    neutralPct,
    negativePct,
    topPositiveKeywords,
    topNegativeKeywords,
    overallSentimentScore,
  };
}
