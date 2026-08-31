import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { paymentGatewayAuditService, PaymentGatewayAuditRecord } from '../../../services/paymentGatewayAuditService';
import { formatCurrency } from '../../../utils/formatters';
import { CreditCard, ShieldCheck, DollarSign } from 'lucide-react';

export const PaymentGatewayAuditView: React.FC = () => {
  const records = useMemo(() => paymentGatewayAuditService.getAll(), []);

  const columns = [
    {
      key: 'transactionRef',
      header: 'Transaction Reference ID',
      sortable: true,
      cell: (row: PaymentGatewayAuditRecord) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.transactionRef}</span>
          <span className="text-[11px] text-slate-400">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'paymentProcessor',
      header: 'Payment Gateway Processor',
      cell: (row: PaymentGatewayAuditRecord) => (
        <Badge variant="primary" size="sm">
          {row.paymentProcessor.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'amountUsd',
      header: 'Settlement Amount',
      align: 'right' as const,
      cell: (row: PaymentGatewayAuditRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.amountUsd)}</span>,
    },
    {
      key: 'riskScore',
      header: 'Stripe Radar Risk',
      align: 'center' as const,
      cell: (row: PaymentGatewayAuditRecord) => <span className="font-mono font-bold text-indigo-600">{row.riskScore} / 100</span>,
    },
    {
      key: 'verificationStatus',
      header: '3D-Secure Status',
      align: 'right' as const,
      cell: (row: PaymentGatewayAuditRecord) => (
        <Badge variant={row.verificationStatus === 'passed_3ds' ? 'success' : 'warning'} size="sm">
          {row.verificationStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Gateway Settlement & 3D-Secure Fraud Audit Log"
        subtitle="Audit checkout payment processor logs (Stripe, PayPal, Braintree, Adyen) and fraud risk scores."
      />

      <Card title="Payment Gateway Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
