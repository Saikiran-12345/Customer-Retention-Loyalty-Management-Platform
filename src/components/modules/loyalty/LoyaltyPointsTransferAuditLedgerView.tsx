import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsTransferAuditLedgerService, TransferAuditLogRecord } from '../../../services/loyaltyPointsTransferAuditLedgerService';
import { ShieldCheck, Send, Coins } from 'lucide-react';

export const LoyaltyPointsTransferAuditLedgerView: React.FC = () => {
  const records = useMemo(() => loyaltyPointsTransferAuditLedgerService.getAll(), []);

  const columns = [
    {
      key: 'transferTransactionRef',
      header: 'Transfer Transaction Ref',
      sortable: true,
      cell: (row: TransferAuditLogRecord) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.transferTransactionRef}</span>,
    },
    {
      key: 'senderCustomerCode',
      header: 'Sender -> Recipient',
      cell: (row: TransferAuditLogRecord) => (
        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">
          {row.senderCustomerCode} ➔ {row.recipientCustomerCode}
        </span>
      ),
    },
    {
      key: 'pointsTransferredCount',
      header: 'Transferred Amount',
      align: 'center' as const,
      cell: (row: TransferAuditLogRecord) => <span className="font-bold font-mono text-emerald-600">+{row.pointsTransferredCount} PTS</span>,
    },
    {
      key: 'fraudFlagState',
      header: 'Fraud Security Audit',
      align: 'right' as const,
      cell: (row: TransferAuditLogRecord) => (
        <Badge variant={row.fraudFlagState === 'cleared' ? 'success' : 'danger'} size="sm">
          {row.fraudFlagState.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Points Transfer Verification & Security Audit Ledger"
        subtitle="Audit peer-to-peer point transfers, transaction reference IDs, and fraud security verification states."
      />

      <Card title="Points Transfer Security Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
