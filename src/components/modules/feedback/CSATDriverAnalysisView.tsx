import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, ProgressBar } from '../../common';
import { feedbackService } from '../../../services/feedbackService';
import { analyzeCSATDrivers, CSATDriverSummary } from '../../../utils/feedbackCSATDriverEngine';
import { MessageSquare, ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react';

export const CSATDriverAnalysisView: React.FC = () => {
  const feedbacks = useMemo(() => feedbackService.getAll(), []);
  const drivers = useMemo(() => analyzeCSATDrivers(feedbacks), [feedbacks]);

  const columns = [
    {
      key: 'category',
      header: 'Feedback Category',
      sortable: true,
      cell: (row: CSATDriverSummary) => (
        <span className="font-bold text-slate-900 dark:text-white capitalize">{row.category.replace('_', ' ')}</span>
      ),
    },
    {
      key: 'averageRating',
      header: 'CSAT Rating',
      align: 'center' as const,
      cell: (row: CSATDriverSummary) => (
        <span className={`font-bold font-mono text-sm ${row.averageRating >= 4.0 ? 'text-emerald-600' : row.averageRating >= 3.0 ? 'text-amber-600' : 'text-rose-600'}`}>
          {row.averageRating} / 5.0
        </span>
      ),
    },
    {
      key: 'positivePercentage',
      header: 'Positive Ratio',
      cell: (row: CSATDriverSummary) => <ProgressBar value={row.positivePercentage} variant="success" />,
    },
    {
      key: 'primaryIssueTrend',
      header: 'Detected Driver Trend',
      cell: (row: CSATDriverSummary) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.primaryIssueTrend}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSAT Satisfaction Drivers & Trend Correlation Analysis"
        subtitle="Category-by-category Breakdown of customer satisfaction drivers, complaint ratios, and rating impacts."
      />
      <Card title="CSAT Driver Correlation Table">
        <Table columns={columns} data={drivers} keyExtractor={r => r.category} />
      </Card>
    </div>
  );
};
