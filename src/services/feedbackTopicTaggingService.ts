/**
 * Customer Feedback Topic Tagging Service
 */

import { extractFeedbackTopicClusters, TopicTagSummary } from '../utils/feedbackTopicTaggingEngine';

export class FeedbackTopicTaggingService {
  getTopicSummaries(): TopicTagSummary[] {
    return extractFeedbackTopicClusters();
  }
}

export const feedbackTopicTaggingService = new FeedbackTopicTaggingService();
