import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackSentimentDriverImpactMatrixService, DriverImpactRecord } from '../../../services/feedbackSentimentDriverImpactMatrixService';
import { Sparkles, MessageSquare, PieChart } from 'lucide-react';

export const FeedbackSentimentDriverImpactMatrixView: React.FC = () => {
  const records = useMemo(() => feedbackSentimentDriverImpactMatrixService.getAll(), []);

  const columns = [
    {
      key: 'driverCategory',
      header: 'CSAT Driver Category',
      sortable: true,
      cell: (row: DriverImpactRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.driverCategory}</span>,
    },
    {
      key: 'positiveMentionsPct',
      header: 'Positive Sentiment %',
      align: 'center' as const,
      cell: (row: DriverImpactRecord) => <span className="font-bold font-mono text-emerald-600">+{row.positiveMentionsPct}%</span>,
    },
    {
      key: 'negativeMentionsPct',
      header: 'Negative Sentiment %',
      align: 'center' as const,
      cell: (row: DriverImpactRecord) => <span className="font-bold font-mono text-rose-600">-{row.negativeMentionsPct}%</span>,
    },
    {
      key: 'netImpactScore',
      header: 'Net Sentiment Impact Score',
      align: 'right' as const,
      cell: (row: DriverImpactRecord) => <span className="font-extrabold font-mono text-indigo-600">+{row.netImpactScore}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Satisfaction Driver Sentiment Impact Matrix"
        subtitle="Analyze positive vs negative sentiment percentages across key satisfaction drivers."
      />

      <Card title="CSAT Driver Impact Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
