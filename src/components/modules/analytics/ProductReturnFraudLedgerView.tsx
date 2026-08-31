import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productReturnFraudLedgerService, ReturnFraudItem } from '../../../services/productReturnFraudLedgerService';
import { ShieldAlert, RotateCcw, AlertTriangle } from 'lucide-react';

export const ProductReturnFraudLedgerView: React.FC = () => {
  const items = useMemo(() => productReturnFraudLedgerService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ReturnFraudItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'totalReturnsIn30Days',
      header: '30-Day Returns Count',
      align: 'center' as const,
      cell: (row: ReturnFraudItem) => <span className="font-bold font-mono text-rose-600">{row.totalReturnsIn30Days} returns</span>,
    },
    {
      key: 'returnToOrderRatioPct',
      header: 'Return-to-Order Ratio',
      align: 'center' as const,
      cell: (row: ReturnFraudItem) => <span className="font-bold font-mono text-rose-600">{row.returnToOrderRatioPct}%</span>,
    },
    {
      key: 'riskCategory',
      header: 'Wardrobing Risk',
      cell: (row: ReturnFraudItem) => (
        <Badge variant={row.riskCategory === 'High Wardrobing Risk' ? 'danger' : 'warning'} size="sm">
          {row.riskCategory}
        </Badge>
      ),
    },
    {
      key: 'actionStatus',
      header: 'Account Status',
      align: 'right' as const,
      cell: (row: ReturnFraudItem) => (
        <Badge variant="primary" size="sm">
          {row.actionStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Return Abuse & Serial Wardrobing Fraud Audit Ledger"
        subtitle="Detect excessive 30-day order returns, wardrobing abuse, and high return-to-order ratio accounts."
      />

      <Card title="Return Fraud Audit Ledger Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
