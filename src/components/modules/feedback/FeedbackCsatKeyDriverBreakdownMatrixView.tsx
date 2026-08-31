import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackCsatKeyDriverBreakdownMatrixService, CsatKeyDriverItem } from '../../../services/feedbackCsatKeyDriverBreakdownMatrixService';
import { Sparkles, MessageSquare, PieChart } from 'lucide-react';

export const FeedbackCsatKeyDriverBreakdownMatrixView: React.FC = () => {
  const items = useMemo(() => feedbackCsatKeyDriverBreakdownMatrixService.getAll(), []);

  const columns = [
    {
      key: 'driverCategory',
      header: 'CSAT Key Driver Category',
      sortable: true,
      cell: (row: CsatKeyDriverItem) => <span className="font-bold text-slate-900 dark:text-white">{row.driverCategory}</span>,
    },
    {
      key: 'positiveVolumePct',
      header: 'Positive Sentiment %',
      align: 'center' as const,
      cell: (row: CsatKeyDriverItem) => <span className="font-bold font-mono text-emerald-600">+{row.positiveVolumePct}%</span>,
    },
    {
      key: 'negativeVolumePct',
      header: 'Negative Sentiment %',
      align: 'center' as const,
      cell: (row: CsatKeyDriverItem) => <span className="font-bold font-mono text-rose-600">-{row.negativeVolumePct}%</span>,
    },
    {
      key: 'netImpactScore',
      header: 'Net CSAT Impact Score',
      align: 'right' as const,
      cell: (row: CsatKeyDriverItem) => <span className="font-extrabold font-mono text-indigo-600">+{row.netImpactScore}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Satisfaction Key Driver Sentiment Breakdown Matrix"
        subtitle="Analyze positive vs negative sentiment percentages across key satisfaction drivers."
      />

      <Card title="CSAT Key Driver Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
