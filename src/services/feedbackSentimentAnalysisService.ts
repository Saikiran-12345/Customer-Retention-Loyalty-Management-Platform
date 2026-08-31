/**
 * Feedback Sentiment Classification & Trend Service
 */

import { analyzeFeedbackSentiment, SentimentAnalysisResult } from '../utils/feedbackSentimentEngine';
import { surveyResponseService } from './surveyResponseService';

export class FeedbackSentimentAnalysisService {
  getSentimentReports(): SentimentAnalysisResult[] {
    const responses = surveyResponseService.getAll();
    return analyzeFeedbackSentiment(responses);
  }
}

export const feedbackSentimentAnalysisService = new FeedbackSentimentAnalysisService();
