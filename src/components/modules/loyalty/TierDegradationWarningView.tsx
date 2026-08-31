import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { tierDegradationWarningService, TierDegradationDigestItem } from '../../../services/tierDegradationWarningService';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, Send, Clock } from 'lucide-react';

export const TierDegradationWarningView: React.FC = () => {
  const { addToast } = useNotifications();
  const items = useMemo(() => tierDegradationWarningService.getAll(), []);

  const handleSendWarning = (customerName: string, tier: string) => {
    addToast('success', 'Warning Dispatched', `Sent urgent ${tier} tier retention warning to ${customerName}.`);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'At-Risk Customer Account',
      sortable: true,
      cell: (row: TierDegradationDigestItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'currentTier',
      header: 'Current Tier',
      cell: (row: TierDegradationDigestItem) => <Badge variant="primary" size="sm">{row.currentTier}</Badge>,
    },
    {
      key: 'projectedDowngradeTier',
      header: 'Projected Downgrade',
      cell: (row: TierDegradationDigestItem) => <Badge variant="danger" size="sm">{row.projectedDowngradeTier}</Badge>,
    },
    {
      key: 'daysRemainingBeforeDowngrade',
      header: 'Days Remaining',
      align: 'center' as const,
      cell: (row: TierDegradationDigestItem) => <span className="font-bold font-mono text-rose-600">{row.daysRemainingBeforeDowngrade} days</span>,
    },
    {
      key: 'spendRequiredToMaintainTier',
      header: 'Spend Required',
      align: 'right' as const,
      cell: (row: TierDegradationDigestItem) => <span className="font-bold font-mono text-emerald-600">${row.spendRequiredToMaintainTier}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: TierDegradationDigestItem) => (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Send className="w-3.5 h-3.5" />}
          onClick={() => handleSendWarning(row.customerName, row.currentTier)}
        >
          Send Warning
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Downgrade Warning Digest & At-Risk Expiration Alerts"
        subtitle="Identify accounts facing imminent tier downgrades and dispatch automated spend incentive warning digests."
      />

      <Card title="At-Risk Tier Downgrade Digest Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
