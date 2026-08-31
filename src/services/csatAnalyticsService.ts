import { SentimentAnalysisReport, analyzeFeedbackSentiment } from '../utils/csatSentimentEngine';
import { feedbackService } from './feedbackService';

export class CsatAnalyticsService {
  getSentimentReport(): SentimentAnalysisReport {
    const feedbacks = feedbackService.getAll();
    return analyzeFeedbackSentiment(feedbacks);
  }
}

export const csatAnalyticsService = new CsatAnalyticsService();
