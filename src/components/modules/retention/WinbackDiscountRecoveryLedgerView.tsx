import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackDiscountRecoveryLedgerService, WinbackRecoveryLedgerRecord } from '../../../services/winbackDiscountRecoveryLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, DollarSign, RefreshCw } from 'lucide-react';

export const WinbackDiscountRecoveryLedgerView: React.FC = () => {
  const records = useMemo(() => winbackDiscountRecoveryLedgerService.getAll(), []);

  const columns = [
    {
      key: 'voucherCode',
      header: 'Win-Back Voucher Code',
      sortable: true,
      cell: (row: WinbackRecoveryLedgerRecord) => (
        <div>
          <span className="font-bold font-mono text-indigo-600 dark:text-indigo-400 block">{row.voucherCode}</span>
          <span className="text-[11px] text-slate-400">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'discountAmountUsd',
      header: 'Discount Granted',
      align: 'right' as const,
      cell: (row: WinbackRecoveryLedgerRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.discountAmountUsd)}</span>,
    },
    {
      key: 'orderTotalUsd',
      header: 'Re-engagement Order Total',
      align: 'right' as const,
      cell: (row: WinbackRecoveryLedgerRecord) => <span className="font-bold font-mono text-slate-900 dark:text-white">{formatCurrency(row.orderTotalUsd)}</span>,
    },
    {
      key: 'netMarginRetainedUsd',
      header: 'Net Margin Retained',
      align: 'right' as const,
      cell: (row: WinbackRecoveryLedgerRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginRetainedUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Voucher Discount Redemption & Net Margin Recovery Audit Ledger"
        subtitle="Audit redeemed win-back apology vouchers, order totals, discount costs, and net margin retained."
      />

      <Card title="Win-Back Margin Recovery Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
