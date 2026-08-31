import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportKbSearchEngineAnalyticsService, KbSearchAnalyticsRecord } from '../../../services/supportKbSearchEngineAnalyticsService';
import { Search, BookOpen, MessageSquare, AlertTriangle } from 'lucide-react';

export const SupportKbSearchEngineAnalyticsView: React.FC = () => {
  const records = useMemo(() => supportKbSearchEngineAnalyticsService.getAll(), []);

  const columns = [
    {
      key: 'searchQueryPhrase',
      header: 'Customer FAQ Search Query',
      sortable: true,
      cell: (row: KbSearchAnalyticsRecord) => <span className="font-bold text-slate-900 dark:text-white font-mono">"{row.searchQueryPhrase}"</span>,
    },
    {
      key: 'totalSearchVolumeCount',
      header: 'Monthly Search Volume',
      align: 'center' as const,
      cell: (row: KbSearchAnalyticsRecord) => <span className="font-bold font-mono text-indigo-600">{row.totalSearchVolumeCount.toLocaleString()} searches</span>,
    },
    {
      key: 'clickThroughRatePct',
      header: 'Article CTR %',
      align: 'center' as const,
      cell: (row: KbSearchAnalyticsRecord) => <span className="font-bold font-mono text-emerald-600">{row.clickThroughRatePct}%</span>,
    },
    {
      key: 'defectedToTicketCount',
      header: 'Defected to Ticket Count',
      align: 'right' as const,
      cell: (row: KbSearchAnalyticsRecord) => <span className="font-bold font-mono text-rose-600">{row.defectedToTicketCount} tickets</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base Search Query Analytics & Ticket Defection Engine"
        subtitle="Audit customer FAQ search volumes, article click-through rates, and support ticket defections."
      />

      <Card title="KB Search Query Analytics Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
