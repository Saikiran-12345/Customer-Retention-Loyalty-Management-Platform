import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { giftCardExtensionLedgerService, GiftCardExtensionRecord } from '../../../services/giftCardExtensionLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { Gift, Calendar, DollarSign } from 'lucide-react';

export const GiftCardExtensionLedgerView: React.FC = () => {
  const records = useMemo(() => giftCardExtensionLedgerService.getAll(), []);

  const columns = [
    {
      key: 'giftCardCode',
      header: 'Gift Card Code',
      sortable: true,
      cell: (row: GiftCardExtensionRecord) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.giftCardCode}</span>
          <span className="text-[11px] text-slate-400">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'remainingBalanceUsd',
      header: 'Unredeemed Balance',
      align: 'right' as const,
      cell: (row: GiftCardExtensionRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.remainingBalanceUsd)}</span>,
    },
    {
      key: 'extensionReason',
      header: 'Extension Reason',
      cell: (row: GiftCardExtensionRecord) => (
        <Badge variant="primary" size="sm">
          {row.extensionReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'approvedBy',
      header: 'Approved By',
      align: 'right' as const,
      cell: (row: GiftCardExtensionRecord) => <span className="font-mono text-xs text-slate-500">{row.approvedBy}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Gift Card Expiration Date Extension Audit Ledger"
        subtitle="Audit courtesy expiration date extensions for unredeemed digital gift cards and VIP store credit vouchers."
      />

      <Card title="Gift Card Extension Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
