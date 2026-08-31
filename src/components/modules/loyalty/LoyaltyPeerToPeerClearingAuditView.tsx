import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPeerToPeerClearingAuditService, P2pClearingAuditItem } from '../../../services/loyaltyPeerToPeerClearingAuditService';
import { formatCurrency } from '../../../utils/formatters';
import { Coins, ShieldCheck, ArrowRight, DollarSign } from 'lucide-react';

export const LoyaltyPeerToPeerClearingAuditView: React.FC = () => {
  const audits = useMemo(() => loyaltyPeerToPeerClearingAuditService.getAll(), []);

  const columns = [
    {
      key: 'transferTransactionId',
      header: 'Transaction Ref',
      sortable: true,
      cell: (row: P2pClearingAuditItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.transferTransactionId}</span>,
    },
    {
      key: 'senderCustomerName',
      header: 'Sender ➔ Recipient Path',
      cell: (row: P2pClearingAuditItem) => (
        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">
          {row.senderCustomerName} ➔ {row.recipientCustomerName}
        </span>
      ),
    },
    {
      key: 'transferredPointsAmount',
      header: 'Points Transferred',
      align: 'center' as const,
      cell: (row: P2pClearingAuditItem) => <span className="font-bold font-mono text-indigo-600">{row.transferredPointsAmount.toLocaleString()} PTS</span>,
    },
    {
      key: 'serviceFeeUsd',
      header: 'Transfer Service Fee',
      align: 'right' as const,
      cell: (row: P2pClearingAuditItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.serviceFeeUsd)}</span>,
    },
    {
      key: 'clearingStatus',
      header: 'Clearing Status',
      align: 'right' as const,
      cell: (row: P2pClearingAuditItem) => (
        <Badge variant="success" size="sm">
          CLEARED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Peer-to-Peer Points Transfer Transaction Clearing Audit Matrix"
        subtitle="Audit member-to-member point transfers, sender/recipient account pairs, and service fee revenues."
      />

      <Card title="P2P Transfer Clearing Table">
        <Table columns={columns} data={audits} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
