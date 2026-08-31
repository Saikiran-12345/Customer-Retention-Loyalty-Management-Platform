import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackTagTaxonomyService, TaxonomyTagItem } from '../../../services/feedbackTagTaxonomyService';
import { Tag, Sparkles, MessageSquare } from 'lucide-react';

export const FeedbackTagTaxonomyView: React.FC = () => {
  const tags = useMemo(() => feedbackTagTaxonomyService.getAll(), []);

  const columns = [
    {
      key: 'tagName',
      header: 'Taxonomy Tag Label',
      sortable: true,
      cell: (row: TaxonomyTagItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.tagName}</span>,
    },
    {
      key: 'departmentCategory',
      header: 'Department Category',
      cell: (row: TaxonomyTagItem) => (
        <Badge variant="primary" size="sm">
          {row.departmentCategory.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'taggedFeedbackCount',
      header: 'Tagged Tickets',
      align: 'center' as const,
      cell: (row: TaxonomyTagItem) => <span className="font-bold font-mono text-indigo-600">{row.taggedFeedbackCount} tickets</span>,
    },
    {
      key: 'avgSentimentScore',
      header: 'Avg Sentiment Score',
      align: 'right' as const,
      cell: (row: TaxonomyTagItem) => (
        <span className={`font-bold font-mono ${row.avgSentimentScore >= 4.0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {row.avgSentimentScore} / 5.0
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback Department Categorization Tag Taxonomy"
        subtitle="Audit feedback categorization tags by department (Product Quality, Shipping, Support, Pricing)."
      />

      <Card title="Feedback Tag Taxonomy Table">
        <Table columns={columns} data={tags} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
