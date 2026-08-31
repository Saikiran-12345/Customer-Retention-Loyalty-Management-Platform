import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackOfferYieldService, WinbackYieldMetric } from '../../../services/winbackOfferYieldService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, RefreshCw, DollarSign, TrendingUp } from 'lucide-react';

export const WinbackOfferYieldView: React.FC = () => {
  const yields = useMemo(() => winbackOfferYieldService.getAll(), []);

  const columns = [
    {
      key: 'offerType',
      header: 'Win-Back Promotion Offer Type',
      sortable: true,
      cell: (row: WinbackYieldMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.offerType}</span>,
    },
    {
      key: 'targetedAccountsCount',
      header: 'Targeted Accounts',
      align: 'center' as const,
      cell: (row: WinbackYieldMetric) => <span className="font-mono text-slate-600">{row.targetedAccountsCount}</span>,
    },
    {
      key: 'redeemedAccountsCount',
      header: 'Re-engaged Accounts',
      align: 'center' as const,
      cell: (row: WinbackYieldMetric) => <span className="font-bold font-mono text-indigo-600">{row.redeemedAccountsCount}</span>,
    },
    {
      key: 'conversionYieldPct',
      header: 'Conversion Yield %',
      align: 'center' as const,
      cell: (row: WinbackYieldMetric) => <span className="font-bold font-mono text-emerald-600">{row.conversionYieldPct}%</span>,
    },
    {
      key: 'incrementalNetProfitUsd',
      header: 'Incremental Net Profit',
      align: 'right' as const,
      cell: (row: WinbackYieldMetric) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.incrementalNetProfitUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Retention Win-Back Offer Conversion Yield & Net Margin Matrix"
        subtitle="Compare re-engagement coupon conversion yields, redemption rates, and net incremental profit."
      />

      <Card title="Win-Back Offer Conversion Yield Table">
        <Table columns={columns} data={yields} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
