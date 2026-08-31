/**
 * Customer Feedback Sentiment Classification Engine
 */

import { CustomerSurveyResponseRecord } from '../services/surveyResponseService';

export interface SentimentAnalysisResult {
  responseId: string;
  customerName: string;
  sentimentTone: 'Positive Promoter' | 'Neutral Passive' | 'Negative Detractor';
  confidenceScore: number; // e.g. 0.95
  detectedKeywords: string[];
  recommendedFollowUp: string;
}

const POSITIVE_KEYWORDS = ['great', 'excellent', 'love', 'fast', 'amazing', 'quality', 'helpful'];
const NEGATIVE_KEYWORDS = ['slow', 'broken', 'damaged', 'late', 'bad', 'poor', 'terrible', 'unhelpful'];

/**
 * Analyzes survey text feedback responses to classify sentiment tone and extract keywords
 */
export function analyzeFeedbackSentiment(responses: CustomerSurveyResponseRecord[]): SentimentAnalysisResult[] {
  return responses.map(r => {
    const text = (r.comments || '').toLowerCase();
    const posMatches = POSITIVE_KEYWORDS.filter(k => text.includes(k));
    const negMatches = NEGATIVE_KEYWORDS.filter(k => text.includes(k));

    let sentimentTone: SentimentAnalysisResult['sentimentTone'] = 'Neutral Passive';
    let confidenceScore = 0.85;

    if (r.ratingScore >= 4 || posMatches.length > negMatches.length) {
      sentimentTone = 'Positive Promoter';
      confidenceScore = 0.95;
    } else if (r.ratingScore <= 2 || negMatches.length > posMatches.length) {
      sentimentTone = 'Negative Detractor';
      confidenceScore = 0.92;
    }

    let recommendedFollowUp = 'Log feedback for product team digest.';
    if (sentimentTone === 'Negative Detractor') {
      recommendedFollowUp = 'Dispatch immediate customer recovery ticket to support desk!';
    } else if (sentimentTone === 'Positive Promoter') {
      recommendedFollowUp = 'Invite customer to post review and earn 150 bonus points.';
    }

    return {
      responseId: r.id,
      customerName: r.customerName || 'Anonymous Member',
      sentimentTone,
      confidenceScore,
      detectedKeywords: [...posMatches, ...negMatches],
      recommendedFollowUp,
    };
  });
}
