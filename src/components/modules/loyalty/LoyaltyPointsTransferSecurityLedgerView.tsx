import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsTransferSecurityLedgerService, PointsSecurityLedgerRecord } from '../../../services/loyaltyPointsTransferSecurityLedgerService';
import { ShieldCheck, Coins, Lock } from 'lucide-react';

export const LoyaltyPointsTransferSecurityLedgerView: React.FC = () => {
  const records = useMemo(() => loyaltyPointsTransferSecurityLedgerService.getAll(), []);

  const columns = [
    {
      key: 'transferRefId',
      header: 'Transfer Security Ref',
      sortable: true,
      cell: (row: PointsSecurityLedgerRecord) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.transferRefId}</span>,
    },
    {
      key: 'senderCustomerName',
      header: 'Sender Account',
      cell: (row: PointsSecurityLedgerRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.senderCustomerName}</span>
          <span className="text-[11px] text-slate-400">{row.senderCustomerCode}</span>
        </div>
      ),
    },
    {
      key: 'transferredPoints',
      header: 'Points Transferred',
      align: 'center' as const,
      cell: (row: PointsSecurityLedgerRecord) => <span className="font-bold font-mono text-indigo-600">{row.transferredPoints.toLocaleString()} PTS</span>,
    },
    {
      key: 'fraudRiskScore',
      header: 'Security Risk Score',
      align: 'center' as const,
      cell: (row: PointsSecurityLedgerRecord) => <span className="font-mono text-emerald-600 font-bold">{row.fraudRiskScore} / 100</span>,
    },
    {
      key: 'securityVerificationStatus',
      header: 'Security Status',
      align: 'right' as const,
      cell: (row: PointsSecurityLedgerRecord) => (
        <Badge variant="success" size="sm">
          CLEARED & VALIDATED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Peer-to-Peer Points Transfer Security & Fraud Audit Ledger"
        subtitle="Audit member point transfer security risks, fraud scores, and verification status."
      />

      <Card title="Transfer Security Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
