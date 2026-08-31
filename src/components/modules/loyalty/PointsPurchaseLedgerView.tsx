import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { pointsPurchaseLedgerService, PointsPurchaseTransaction } from '../../../services/pointsPurchaseLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, Coins, CreditCard } from 'lucide-react';

export const PointsPurchaseLedgerView: React.FC = () => {
  const transactions = useMemo(() => pointsPurchaseLedgerService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: PointsPurchaseTransaction) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'pointsPurchasedCount',
      header: 'Points Top-Up Package',
      align: 'center' as const,
      cell: (row: PointsPurchaseTransaction) => (
        <span className="font-bold font-mono text-indigo-600">+{row.pointsPurchasedCount} PTS</span>
      ),
    },
    {
      key: 'paymentAmountUsd',
      header: 'Payment Amount',
      align: 'right' as const,
      cell: (row: PointsPurchaseTransaction) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.paymentAmountUsd)}</span>,
    },
    {
      key: 'paymentMethod',
      header: 'Payment Gateway',
      align: 'center' as const,
      cell: (row: PointsPurchaseTransaction) => (
        <Badge variant="primary" size="sm">
          {row.paymentMethod.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'transactionStatus',
      header: 'Status',
      align: 'right' as const,
      cell: (row: PointsPurchaseTransaction) => (
        <Badge variant="success" size="sm">
          COMPLETED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Point Top-Up Direct Purchase Financial Ledger"
        subtitle="Audit member point package purchases, payment gateway settlement logs, and point top-up revenue."
      />

      <Card title="Point Package Top-Up Transactions Table">
        <Table columns={columns} data={transactions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
