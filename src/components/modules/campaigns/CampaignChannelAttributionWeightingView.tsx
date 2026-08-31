import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignChannelAttributionWeightingService, AttributionWeightAuditRecord } from '../../../services/campaignChannelAttributionWeightingService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Sliders, DollarSign } from 'lucide-react';

export const CampaignChannelAttributionWeightingView: React.FC = () => {
  const records = useMemo(() => campaignChannelAttributionWeightingService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Channel',
      sortable: true,
      cell: (row: AttributionWeightAuditRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'firstTouchWeightPct',
      header: 'First Touch (40%)',
      align: 'center' as const,
      cell: (row: AttributionWeightAuditRecord) => <span className="font-mono text-indigo-600 font-bold">{row.firstTouchWeightPct}%</span>,
    },
    {
      key: 'lastTouchWeightPct',
      header: 'Last Touch (40%)',
      align: 'center' as const,
      cell: (row: AttributionWeightAuditRecord) => <span className="font-mono text-indigo-600 font-bold">{row.lastTouchWeightPct}%</span>,
    },
    {
      key: 'totalAttributedSalesUsd',
      header: 'Attributed Revenue ($)',
      align: 'right' as const,
      cell: (row: AttributionWeightAuditRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalAttributedSalesUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Touch Channel Attribution Weighting Audit Matrix"
        subtitle="Audit channel multi-touch attribution percentage weights (U-shaped 40/20/40 model)."
      />

      <Card title="Attribution Weightings Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
