import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackOfferYieldOptimizerMatrixService, WinbackYieldMatrixRecord } from '../../../services/winbackOfferYieldOptimizerMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, RefreshCw, DollarSign, TrendingUp } from 'lucide-react';

export const WinbackOfferYieldOptimizerMatrixView: React.FC = () => {
  const records = useMemo(() => winbackOfferYieldOptimizerMatrixService.getAll(), []);

  const columns = [
    {
      key: 'offerIncentiveTitle',
      header: 'Win-Back Offer Incentive',
      sortable: true,
      cell: (row: WinbackYieldMatrixRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.offerIncentiveTitle}</span>,
    },
    {
      key: 'targetDormantWindowDays',
      header: 'Dormant Inactivity Trigger',
      align: 'center' as const,
      cell: (row: WinbackYieldMatrixRecord) => <span className="font-bold font-mono text-indigo-600">{row.targetDormantWindowDays} days</span>,
    },
    {
      key: 'conversionYieldPct',
      header: 'Conversion Yield %',
      align: 'center' as const,
      cell: (row: WinbackYieldMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{row.conversionYieldPct}%</span>,
    },
    {
      key: 'netMarginRetainedUsd',
      header: 'Net Margin Retained ($)',
      align: 'right' as const,
      cell: (row: WinbackYieldMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginRetainedUsd)}</span>,
    },
    {
      key: 'yieldRating',
      header: 'Margin Rating',
      align: 'right' as const,
      cell: (row: WinbackYieldMatrixRecord) => (
        <Badge variant="success" size="sm">
          {row.yieldRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Campaign Offer Incentive Net Margin Yield Optimizer Matrix"
        subtitle="Compare re-engagement coupon yields, dormant inactivity triggers, and net margin dollar returns."
      />

      <Card title="Win-Back Yield Optimizer Matrix Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
