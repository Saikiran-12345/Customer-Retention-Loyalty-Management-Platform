import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { referralAffiliateLedgerService, ReferralLedgerEntry } from '../../../services/referralAffiliateLedgerService';
import { summarizeReferralAffiliateLedger } from '../../../utils/referralAffiliateLedgerEngine';
import { Users, DollarSign, Gift, CheckCircle2 } from 'lucide-react';

export const ReferralAffiliateLedgerView: React.FC = () => {
  const entries = useMemo(() => referralAffiliateLedgerService.getAll(), []);
  const summary = useMemo(() => summarizeReferralAffiliateLedger(entries), [entries]);

  const columns = [
    {
      key: 'referrerName',
      header: 'Referrer Account',
      sortable: true,
      cell: (row: ReferralLedgerEntry) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.referrerName}</span>
          <span className="font-mono text-[11px] text-slate-400">Code: {row.referralCode}</span>
        </div>
      ),
    },
    {
      key: 'refereeName',
      header: 'Referred Customer',
      cell: (row: ReferralLedgerEntry) => <span className="font-bold text-slate-800 dark:text-slate-200">{row.refereeName}</span>,
    },
    {
      key: 'commissionAmount',
      header: 'Affiliate Payout Bonus',
      align: 'center' as const,
      cell: (row: ReferralLedgerEntry) => (
        <span className="font-bold font-mono text-emerald-600">
          {row.commissionType === 'points' ? `+${row.commissionAmount} PTS` : `$${row.commissionAmount} CREDIT`}
        </span>
      ),
    },
    {
      key: 'payoutStatus',
      header: 'Payout Status',
      align: 'right' as const,
      cell: (row: ReferralLedgerEntry) => (
        <Badge variant={row.payoutStatus === 'paid_out' ? 'success' : row.payoutStatus === 'approved' ? 'primary' : 'warning'} size="sm">
          {row.payoutStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Referral Affiliate Commission & Bonus Payout Ledger"
        subtitle="Track advocate referral earnings, commission payouts, referee conversions, and affiliate statuses."
      />

      <Card title="Referral Affiliate Payout Ledger Table">
        <Table columns={columns} data={entries} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
