import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { kbSearchAnalyticsService, KbSearchQueryItem } from '../../../services/kbSearchAnalyticsService';
import { Search, BookOpen, Eye } from 'lucide-react';

export const KbSearchAnalyticsView: React.FC = () => {
  const searches = useMemo(() => kbSearchAnalyticsService.getAll(), []);

  const columns = [
    {
      key: 'searchQueryText',
      header: 'Customer Search Query',
      sortable: true,
      cell: (row: KbSearchQueryItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">"{row.searchQueryText}"</span>,
    },
    {
      key: 'searchCount',
      header: 'Monthly Search Volume',
      align: 'center' as const,
      cell: (row: KbSearchQueryItem) => <span className="font-bold font-mono text-indigo-600">{row.searchCount} searches</span>,
    },
    {
      key: 'clickThroughToArticlePct',
      header: 'Article Click-Through %',
      align: 'center' as const,
      cell: (row: KbSearchQueryItem) => <span className="font-bold font-mono text-emerald-600">{row.clickThroughToArticlePct}%</span>,
    },
    {
      key: 'zeroResultsFound',
      header: 'Query Result Status',
      align: 'right' as const,
      cell: (row: KbSearchQueryItem) => (
        <Badge variant={row.zeroResultsFound ? 'danger' : 'success'} size="sm">
          {row.zeroResultsFound ? 'NO ARTICLES FOUND' : 'ARTICLES MATCHED'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base Self-Service Search Query Analytics & Content Gap Matrix"
        subtitle="Audit customer search terms, search volumes, article click-through rates, and missing content queries."
      />

      <Card title="Knowledge Base Search Queries Table">
        <Table columns={columns} data={searches} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
