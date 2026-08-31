import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackSentimentAnalysisService } from '../../../services/feedbackSentimentAnalysisService';
import { SentimentAnalysisResult } from '../../../utils/feedbackSentimentEngine';
import { MessageSquare, Sparkles, AlertTriangle } from 'lucide-react';

export const FeedbackSentimentAnalysisView: React.FC = () => {
  const reports = useMemo(() => feedbackSentimentAnalysisService.getSentimentReports(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: SentimentAnalysisResult) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.recommendedFollowUp}</span>
        </div>
      ),
    },
    {
      key: 'sentimentTone',
      header: 'Sentiment Classification',
      cell: (row: SentimentAnalysisResult) => (
        <Badge variant={row.sentimentTone === 'Positive Promoter' ? 'success' : row.sentimentTone === 'Negative Detractor' ? 'danger' : 'warning'} size="sm">
          {row.sentimentTone}
        </Badge>
      ),
    },
    {
      key: 'confidenceScore',
      header: 'ML Confidence',
      align: 'center' as const,
      cell: (row: SentimentAnalysisResult) => <span className="font-bold font-mono text-indigo-600">{Math.round(row.confidenceScore * 100)}%</span>,
    },
    {
      key: 'detectedKeywords',
      header: 'Detected Sentiment Keywords',
      cell: (row: SentimentAnalysisResult) => (
        <div className="flex flex-wrap gap-1">
          {row.detectedKeywords.map(kw => (
            <span key={kw} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-mono">
              {kw}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback NLP Sentiment Analysis & Detractor Recovery"
        subtitle="Automated sentiment classification tagging promoters, passives, and detractors with follow-up workflow triggers."
      />

      <Card title="Feedback Sentiment Classification Audit Table">
        <Table columns={columns} data={reports} keyExtractor={r => r.responseId} />
      </Card>
    </div>
  );
};
