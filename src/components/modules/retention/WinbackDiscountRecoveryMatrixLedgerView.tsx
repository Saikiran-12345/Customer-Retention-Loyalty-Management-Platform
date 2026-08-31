import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackDiscountRecoveryMatrixLedgerService, WinbackLedgerItem } from '../../../services/winbackDiscountRecoveryMatrixLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, RefreshCw, DollarSign } from 'lucide-react';

export const WinbackDiscountRecoveryMatrixLedgerView: React.FC = () => {
  const items = useMemo(() => winbackDiscountRecoveryMatrixLedgerService.getAll(), []);

  const columns = [
    {
      key: 'offerCategory',
      header: 'Win-Back Offer Category',
      sortable: true,
      cell: (row: WinbackLedgerItem) => <span className="font-bold text-slate-900 dark:text-white">{row.offerCategory}</span>,
    },
    {
      key: 'redemptionRatePct',
      header: 'Redemption Rate %',
      align: 'center' as const,
      cell: (row: WinbackLedgerItem) => <span className="font-bold font-mono text-emerald-600">{row.redemptionRatePct}%</span>,
    },
    {
      key: 'averageOrderValueUsd',
      header: 'Re-engagement AOV',
      align: 'right' as const,
      cell: (row: WinbackLedgerItem) => <span className="font-mono text-slate-500">{formatCurrency(row.averageOrderValueUsd)}</span>,
    },
    {
      key: 'netMarginRetainedUsd',
      header: 'Net Margin Retained ($)',
      align: 'right' as const,
      cell: (row: WinbackLedgerItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginRetainedUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Campaign Offer Discount Margin Yield Recovery Ledger"
        subtitle="Audit re-engagement offer redemption rates, customer re-engagement order values, and net margin dollar returns."
      />

      <Card title="Win-Back Discount Recovery Ledger Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
