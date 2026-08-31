import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { surveyKeywordExtractionService, KeywordFrequencyItem } from '../../../services/surveyKeywordExtractionService';
import { Sparkles, MessageSquare, Tag } from 'lucide-react';

export const SurveyKeywordExtractionView: React.FC = () => {
  const keywords = useMemo(() => surveyKeywordExtractionService.getAll(), []);

  const columns = [
    {
      key: 'keywordPhrase',
      header: 'Extracted Keyword / N-Gram Phrase',
      sortable: true,
      cell: (row: KeywordFrequencyItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.keywordPhrase}</span>,
    },
    {
      key: 'mentionCount',
      header: 'Mention Frequency',
      align: 'center' as const,
      cell: (row: KeywordFrequencyItem) => <span className="font-bold font-mono text-indigo-600">{row.mentionCount} mentions</span>,
    },
    {
      key: 'sentimentTone',
      header: 'Sentiment Classification',
      cell: (row: KeywordFrequencyItem) => (
        <Badge variant={row.sentimentTone === 'Positive' ? 'success' : row.sentimentTone === 'Negative' ? 'danger' : 'warning'} size="sm">
          {row.sentimentTone.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'impactScore',
      header: 'CSAT Impact Score',
      align: 'right' as const,
      cell: (row: KeywordFrequencyItem) => (
        <span className={`font-bold font-mono ${row.impactScore >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {row.impactScore >= 0 ? `+${row.impactScore}` : `${row.impactScore}`}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback NLP Keyword & Topic Frequency Extractor"
        subtitle="Audit recurring phrases in survey feedback, sentiment tones, and CSAT impact scores."
      />

      <Card title="Extracted Keywords Table">
        <Table columns={columns} data={keywords} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
