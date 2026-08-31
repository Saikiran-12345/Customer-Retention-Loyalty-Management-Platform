/**
 * Voice Call Transcript Sentiment Analysis & Keyword Extractor
 */

export interface CallSentimentAnalysisResult {
  detectedTone: 'Positive' | 'Neutral' | 'Frustrated';
  recommendedKbArticleId: string;
  urgentEscalationRequired: boolean;
}

export function analyzeTranscriptSentiment(transcriptText: string): CallSentimentAnalysisResult {
  const lower = transcriptText.toLowerCase();

  if (lower.includes('delayed') || lower.includes('frustrated') || lower.includes('damaged')) {
    return {
      detectedTone: 'Frustrated',
      recommendedKbArticleId: 'kb-102',
      urgentEscalationRequired: true,
    };
  }

  if (lower.includes('points') || lower.includes('reward') || lower.includes('thank')) {
    return {
      detectedTone: 'Positive',
      recommendedKbArticleId: 'kb-101',
      urgentEscalationRequired: false,
    };
  }

  return {
    detectedTone: 'Neutral',
    recommendedKbArticleId: 'kb-100',
    urgentEscalationRequired: false,
  };
}
