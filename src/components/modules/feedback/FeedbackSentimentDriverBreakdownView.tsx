import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackSentimentDriverBreakdownService, SentimentDriverBreakdownItem } from '../../../services/feedbackSentimentDriverBreakdownService';
import { Sparkles, MessageSquare, PieChart, Activity } from 'lucide-react';

export const FeedbackSentimentDriverBreakdownView: React.FC = () => {
  const drivers = useMemo(() => feedbackSentimentDriverBreakdownService.getAll(), []);

  const columns = [
    {
      key: 'driverCategory',
      header: 'CSAT Driver Sentiment Category',
      sortable: true,
      cell: (row: SentimentDriverBreakdownItem) => <span className="font-bold text-slate-900 dark:text-white">{row.driverCategory}</span>,
    },
    {
      key: 'positiveVolumePct',
      header: 'Positive Sentiment %',
      align: 'center' as const,
      cell: (row: SentimentDriverBreakdownItem) => <span className="font-bold font-mono text-emerald-600">+{row.positiveVolumePct}%</span>,
    },
    {
      key: 'negativeVolumePct',
      header: 'Negative Sentiment %',
      align: 'center' as const,
      cell: (row: SentimentDriverBreakdownItem) => <span className="font-bold font-mono text-rose-600">-{row.negativeVolumePct}%</span>,
    },
    {
      key: 'netDriverScore',
      header: 'Net Driver Score',
      align: 'right' as const,
      cell: (row: SentimentDriverBreakdownItem) => (
        <span className={`font-extrabold font-mono text-base ${row.netDriverScore >= 50 ? 'text-emerald-600' : 'text-indigo-600'}`}>
          +{row.netDriverScore}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Satisfaction (CSAT) Key Driver Sentiment Breakdown & Net Impact"
        subtitle="Analyze positive vs negative sentiment percentages across core service drivers (Quality, Delivery, Support, Checkout)."
      />

      <Card title="CSAT Key Driver Sentiment Table">
        <Table columns={columns} data={drivers} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
