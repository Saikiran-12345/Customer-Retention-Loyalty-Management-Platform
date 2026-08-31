import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignChannelRoiAttributionService, ChannelAttributionMetric } from '../../../services/campaignChannelRoiAttributionService';
import { formatCurrency } from '../../../utils/formatters';
import { PieChart, TrendingUp, DollarSign, Share2 } from 'lucide-react';

export const CampaignChannelRoiAttributionView: React.FC = () => {
  const metrics = useMemo(() => campaignChannelRoiAttributionService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Ad Channel',
      sortable: true,
      cell: (row: ChannelAttributionMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'adBudgetSpentUsd',
      header: 'Ad Budget Spend',
      align: 'right' as const,
      cell: (row: ChannelAttributionMetric) => <span className="font-mono text-slate-500">{formatCurrency(row.adBudgetSpentUsd)}</span>,
    },
    {
      key: 'attributedRevenueUsd',
      header: 'Attributed Revenue',
      align: 'right' as const,
      cell: (row: ChannelAttributionMetric) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.attributedRevenueUsd)}</span>,
    },
    {
      key: 'roasMultiplier',
      header: 'ROAS Return',
      align: 'center' as const,
      cell: (row: ChannelAttributionMetric) => <span className="font-bold font-mono text-indigo-600">{row.roasMultiplier}x</span>,
    },
    {
      key: 'firstTouchAttributionPct',
      header: 'First-Touch %',
      align: 'center' as const,
      cell: (row: ChannelAttributionMetric) => <span className="font-mono text-xs text-slate-600">{row.firstTouchAttributionPct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Channel Multi-Touch Attribution & Return on Ad Spend (ROAS)"
        subtitle="Compare acquisition channels, ROAS multipliers, first-touch awareness, and last-touch conversion attribution."
      />

      <Card title="Marketing Channel ROI Attribution Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
