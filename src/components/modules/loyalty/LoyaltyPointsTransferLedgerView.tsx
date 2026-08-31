import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsTransferLedgerService, PointsTransferRecord } from '../../../services/loyaltyPointsTransferLedgerService';
import { Send, Coins, Users } from 'lucide-react';

export const LoyaltyPointsTransferLedgerView: React.FC = () => {
  const transfers = useMemo(() => loyaltyPointsTransferLedgerService.getAll(), []);

  const columns = [
    {
      key: 'senderName',
      header: 'Sender Account',
      sortable: true,
      cell: (row: PointsTransferRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.senderName}</span>
          <span className="text-[11px] text-slate-400">{row.senderCustomerCode}</span>
        </div>
      ),
    },
    {
      key: 'recipientName',
      header: 'Recipient Account',
      cell: (row: PointsTransferRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.recipientName}</span>
          <span className="text-[11px] text-slate-400">{row.recipientCustomerCode}</span>
        </div>
      ),
    },
    {
      key: 'transferredPointsAmount',
      header: 'Transferred Points',
      align: 'center' as const,
      cell: (row: PointsTransferRecord) => <span className="font-bold font-mono text-indigo-600">+{row.transferredPointsAmount} PTS</span>,
    },
    {
      key: 'transferFeePoints',
      header: 'Transfer Service Fee',
      align: 'right' as const,
      cell: (row: PointsTransferRecord) => <span className="font-mono text-slate-500">{row.transferFeePoints} pts fee</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Peer-to-Peer (P2P) Points Transfer & Gifting Audit Ledger"
        subtitle="Audit member-to-member point transfers, friend gifting transactions, and service fee subtractions."
      />

      <Card title="P2P Points Transfers Table">
        <Table columns={columns} data={transfers} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
