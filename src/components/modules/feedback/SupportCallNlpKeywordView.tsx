import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportCallNlpKeywordService, CallNlpKeywordItem } from '../../../services/supportCallNlpKeywordService';
import { Phone, Sparkles, MessageSquare } from 'lucide-react';

export const SupportCallNlpKeywordView: React.FC = () => {
  const keywords = useMemo(() => supportCallNlpKeywordService.getAll(), []);

  const columns = [
    {
      key: 'extractedPhrase',
      header: 'Extracted Voice Call Phrase',
      sortable: true,
      cell: (row: CallNlpKeywordItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.extractedPhrase}</span>,
    },
    {
      key: 'frequencyInCallsCount',
      header: 'Call Frequency',
      align: 'center' as const,
      cell: (row: CallNlpKeywordItem) => <span className="font-bold font-mono text-indigo-600">{row.frequencyInCallsCount} calls</span>,
    },
    {
      key: 'sentimentImpactTone',
      header: 'Customer Tone',
      cell: (row: CallNlpKeywordItem) => (
        <Badge variant={row.sentimentImpactTone === 'Positive' ? 'success' : row.sentimentImpactTone === 'Frustrated' ? 'danger' : 'warning'} size="sm">
          {row.sentimentImpactTone.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'recommendedKnowledgeBaseId',
      header: 'KB Article Reference',
      align: 'right' as const,
      cell: (row: CallNlpKeywordItem) => <span className="font-mono text-xs text-indigo-600 font-bold">{row.recommendedKnowledgeBaseId}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support Voice Call NLP Keyword & Sentiment Topic Extractor"
        subtitle="Extract recurring voice phrases, customer sentiment tones, and recommended knowledge base FAQ references."
      />

      <Card title="Voice Call NLP Keywords Table">
        <Table columns={columns} data={keywords} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
