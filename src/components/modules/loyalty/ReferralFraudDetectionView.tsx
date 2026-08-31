import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { referralFraudDetectionService, ReferralFraudAuditRecord } from '../../../services/referralFraudDetectionService';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const ReferralFraudDetectionView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const audits = useMemo(() => referralFraudDetectionService.getAll(), [refreshTrigger]);

  const handleClear = (id: string, code: string) => {
    referralFraudDetectionService.resolveAudit(id, 'cleared');
    addToast('success', 'Payout Cleared', `Approved referral bonus for code ${code}.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'referrerName',
      header: 'Advocate Referrer Account',
      sortable: true,
      cell: (row: ReferralFraudAuditRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.referrerName}</span>
          <span className="font-mono text-[11px] text-slate-400">Code: {row.referrerCode}</span>
        </div>
      ),
    },
    {
      key: 'refereeEmail',
      header: 'Referred Email Address',
      cell: (row: ReferralFraudAuditRecord) => <span className="font-mono text-xs text-slate-700 dark:text-slate-300">{row.refereeEmail}</span>,
    },
    {
      key: 'fraudFlagReason',
      header: 'Fraud Flag Trigger',
      cell: (row: ReferralFraudAuditRecord) => (
        <Badge variant="danger" size="sm">
          {row.fraudFlagReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'riskScore',
      header: 'Fraud Risk Score',
      align: 'center' as const,
      cell: (row: ReferralFraudAuditRecord) => <span className="font-bold font-mono text-rose-600">{row.riskScore} / 100</span>,
    },
    {
      key: 'payoutHoldStatus',
      header: 'Payout Status',
      align: 'right' as const,
      cell: (row: ReferralFraudAuditRecord) =>
        row.payoutHoldStatus === 'cleared' ? (
          <Badge variant="success" size="sm">
            CLEARED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleClear(row.id, row.referrerCode)}>
            Clear Payout
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referral Program Self-Referral Fraud & Disposable Email Audit"
        subtitle="Detect fake self-referral abuse, same-IP address claims, disposable email domains, and fraud risk scores."
      />

      <Card title="Referral Fraud Audit Table">
        <Table columns={columns} data={audits} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
