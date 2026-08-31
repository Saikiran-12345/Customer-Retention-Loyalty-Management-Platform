import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignRevenueAttributionWeightingEngineService, AttributionEngineItem } from '../../../services/campaignRevenueAttributionWeightingEngineService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Sliders, DollarSign, BarChart2 } from 'lucide-react';

export const CampaignRevenueAttributionWeightingEngineView: React.FC = () => {
  const items = useMemo(() => campaignRevenueAttributionWeightingEngineService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Acquisition Channel',
      sortable: true,
      cell: (row: AttributionEngineItem) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'uShapedAttributedRevenueUsd',
      header: 'U-Shaped Attributed Revenue',
      align: 'right' as const,
      cell: (row: AttributionEngineItem) => <span className="font-extrabold font-mono text-emerald-600">{formatCurrency(row.uShapedAttributedRevenueUsd)}</span>,
    },
    {
      key: 'linearAttributedRevenueUsd',
      header: 'Linear Revenue',
      align: 'right' as const,
      cell: (row: AttributionEngineItem) => <span className="font-mono text-slate-500">{formatCurrency(row.linearAttributedRevenueUsd)}</span>,
    },
    {
      key: 'firstTouchRevenueUsd',
      header: 'First-Touch Revenue',
      align: 'right' as const,
      cell: (row: AttributionEngineItem) => <span className="font-mono text-indigo-600 font-bold">{formatCurrency(row.firstTouchRevenueUsd)}</span>,
    },
    {
      key: 'lastTouchRevenueUsd',
      header: 'Last-Touch Revenue',
      align: 'right' as const,
      cell: (row: AttributionEngineItem) => <span className="font-mono text-indigo-600 font-bold">{formatCurrency(row.lastTouchRevenueUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Touch Channel Revenue Attribution Weighting Engine Matrix"
        subtitle="Audit multi-touch revenue attribution calculations across U-Shaped, Linear, First-Touch, and Last-Touch models."
      />

      <Card title="Attribution Calculation Engine Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
