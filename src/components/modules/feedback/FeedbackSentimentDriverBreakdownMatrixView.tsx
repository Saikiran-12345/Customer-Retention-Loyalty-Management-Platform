import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackSentimentDriverBreakdownMatrixService, DriverMatrixRecord } from '../../../services/feedbackSentimentDriverBreakdownMatrixService';
import { Sparkles, MessageSquare, PieChart } from 'lucide-react';

export const FeedbackSentimentDriverBreakdownMatrixView: React.FC = () => {
  const records = useMemo(() => feedbackSentimentDriverBreakdownMatrixService.getAll(), []);

  const columns = [
    {
      key: 'csatDriverName',
      header: 'CSAT Driver Category',
      sortable: true,
      cell: (row: DriverMatrixRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.csatDriverName}</span>,
    },
    {
      key: 'positiveMentionsPct',
      header: 'Positive Sentiment %',
      align: 'center' as const,
      cell: (row: DriverMatrixRecord) => <span className="font-bold font-mono text-emerald-600">+{row.positiveMentionsPct}%</span>,
    },
    {
      key: 'negativeMentionsPct',
      header: 'Negative Sentiment %',
      align: 'center' as const,
      cell: (row: DriverMatrixRecord) => <span className="font-bold font-mono text-rose-600">-{row.negativeMentionsPct}%</span>,
    },
    {
      key: 'netCsatImpactScore',
      header: 'Net Impact Score',
      align: 'right' as const,
      cell: (row: DriverMatrixRecord) => <span className="font-extrabold font-mono text-indigo-600">+{row.netCsatImpactScore}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Satisfaction Driver Sentiment Matrix & Net CSAT Impact"
        subtitle="Audit positive vs negative sentiment percentages across key satisfaction drivers."
      />

      <Card title="CSAT Drivers Matrix Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
