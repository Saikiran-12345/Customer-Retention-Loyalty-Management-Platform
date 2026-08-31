import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackCsatDriverSentimentRegistryService, CsatSentimentRegistryRecord } from '../../../services/feedbackCsatDriverSentimentRegistryService';
import { Sparkles, MessageSquare, PieChart } from 'lucide-react';

export const FeedbackCsatDriverSentimentRegistryView: React.FC = () => {
  const records = useMemo(() => feedbackCsatDriverSentimentRegistryService.getAll(), []);

  const columns = [
    {
      key: 'driverCategory',
      header: 'CSAT Driver Category',
      sortable: true,
      cell: (row: CsatSentimentRegistryRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.driverCategory}</span>,
    },
    {
      key: 'positiveMentionsCount',
      header: 'Positive Mentions',
      align: 'center' as const,
      cell: (row: CsatSentimentRegistryRecord) => <span className="font-bold font-mono text-emerald-600">+{row.positiveMentionsCount}</span>,
    },
    {
      key: 'negativeMentionsCount',
      header: 'Negative Mentions',
      align: 'center' as const,
      cell: (row: CsatSentimentRegistryRecord) => <span className="font-bold font-mono text-rose-600">-{row.negativeMentionsCount}</span>,
    },
    {
      key: 'netScore',
      header: 'Net Sentiment Impact Score',
      align: 'right' as const,
      cell: (row: CsatSentimentRegistryRecord) => <span className="font-extrabold font-mono text-indigo-600">+{row.netScore}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Satisfaction Driver Sentiment Registry & Net Impact Score"
        subtitle="Audit positive vs negative feedback mentions across core service drivers."
      />

      <Card title="CSAT Driver Sentiment Registry Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
