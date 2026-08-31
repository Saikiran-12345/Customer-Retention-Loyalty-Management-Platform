import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackDiscountRecoveryMatrixService, WinbackMatrixItem } from '../../../services/winbackDiscountRecoveryMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, RefreshCw, DollarSign, TrendingUp } from 'lucide-react';

export const WinbackDiscountRecoveryMatrixView: React.FC = () => {
  const items = useMemo(() => winbackDiscountRecoveryMatrixService.getAll(), []);

  const columns = [
    {
      key: 'offerCategory',
      header: 'Win-Back Offer Category',
      sortable: true,
      cell: (row: WinbackMatrixItem) => <span className="font-bold text-slate-900 dark:text-white">{row.offerCategory}</span>,
    },
    {
      key: 'redemptionRatePct',
      header: 'Redemption Rate %',
      align: 'center' as const,
      cell: (row: WinbackMatrixItem) => <span className="font-bold font-mono text-emerald-600">{row.redemptionRatePct}%</span>,
    },
    {
      key: 'averageOrderValueUsd',
      header: 'Re-engagement AOV',
      align: 'right' as const,
      cell: (row: WinbackMatrixItem) => <span className="font-mono text-slate-500">{formatCurrency(row.averageOrderValueUsd)}</span>,
    },
    {
      key: 'netMarginRetainedUsd',
      header: 'Net Margin Retained ($)',
      align: 'right' as const,
      cell: (row: WinbackMatrixItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginRetainedUsd)}</span>,
    },
    {
      key: 'yieldRating',
      header: 'Margin Yield Rating',
      align: 'right' as const,
      cell: (row: WinbackMatrixItem) => (
        <Badge variant="success" size="sm">
          {row.yieldRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Promotion Offer Discount Margin Yield & Recovery Matrix"
        subtitle="Compare re-engagement coupon redemption rates, average order values, and net margin retained."
      />

      <Card title="Win-Back Margin Yield Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
