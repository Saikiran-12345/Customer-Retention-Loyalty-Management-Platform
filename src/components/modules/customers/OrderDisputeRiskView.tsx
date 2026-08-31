import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { orderDisputeRiskService, CustomerDisputeRecord } from '../../../services/orderDisputeRiskService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, AlertTriangle, FileText } from 'lucide-react';

export const OrderDisputeRiskView: React.FC = () => {
  const disputes = useMemo(() => orderDisputeRiskService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerDisputeRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">Order: {row.orderNumber}</span>
        </div>
      ),
    },
    {
      key: 'disputeReason',
      header: 'Dispute Reason',
      cell: (row: CustomerDisputeRecord) => (
        <Badge variant="primary" size="sm">
          {row.disputeReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'disputeAmount',
      header: 'Disputed Amount',
      align: 'right' as const,
      cell: (row: CustomerDisputeRecord) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.disputeAmount)}</span>,
    },
    {
      key: 'riskScore',
      header: 'Chargeback Risk Score',
      align: 'center' as const,
      cell: (row: CustomerDisputeRecord) => (
        <span className={`font-bold font-mono ${row.riskScore >= 70 ? 'text-rose-600' : 'text-amber-600'}`}>
          {row.riskScore} / 100
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Dispute Status',
      align: 'right' as const,
      cell: (row: CustomerDisputeRecord) => (
        <Badge variant={row.status === 'challenged' ? 'danger' : row.status === 'resolved' ? 'success' : 'warning'} size="sm">
          {row.status.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Order Dispute & Chargeback Risk Audit Matrix"
        subtitle="Monitor customer order disputes, refund claim reasons, chargeback risk scores, and dispute challenge statuses."
      />

      <Card title="Order Dispute Risk Audit Table">
        <Table columns={columns} data={disputes} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
