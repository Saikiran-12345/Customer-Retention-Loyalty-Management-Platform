import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { loyaltyTierExpiryPolicyService, TierExpiryPolicy } from '../../../services/loyaltyTierExpiryPolicyService';
import { useNotifications, useModal } from '../../../hooks';
import { Clock, Plus, ShieldAlert } from 'lucide-react';

export const LoyaltyTierExpiryPolicyView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const policies = useMemo(() => loyaltyTierExpiryPolicyService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [policyName, setPolicyName] = useState('');
  const [tierName, setTierName] = useState<TierExpiryPolicy['tierName']>('Gold');
  const [gracePeriodDays, setGracePeriodDays] = useState(60);
  const [pointsValidityMonths, setPointsValidityMonths] = useState(18);

  const handleCreatePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!policyName.trim()) return;

    loyaltyTierExpiryPolicyService.createPolicy({
      policyName: policyName.trim(),
      tierName,
      gracePeriodDays: Number(gracePeriodDays),
      pointsValidityMonths: Number(pointsValidityMonths),
      autoSendWarningEmailDays: 14,
      isSoftDowngradeAllowed: true,
    });

    addToast('success', 'Policy Saved', `Saved tier expiration policy "${policyName}".`);
    addModal.close();
    setPolicyName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'policyName',
      header: 'Tier Grace Expiration Policy',
      sortable: true,
      cell: (row: TierExpiryPolicy) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.policyName}</span>
          <span className="text-[11px] text-slate-400">Target Tier: {row.tierName}</span>
        </div>
      ),
    },
    {
      key: 'gracePeriodDays',
      header: 'Grace Period',
      align: 'center' as const,
      cell: (row: TierExpiryPolicy) => <span className="font-bold font-mono text-indigo-600">{row.gracePeriodDays} days</span>,
    },
    {
      key: 'pointsValidityMonths',
      header: 'Points Validity',
      align: 'center' as const,
      cell: (row: TierExpiryPolicy) => <span className="font-mono text-slate-500">{row.pointsValidityMonths} mo</span>,
    },
    {
      key: 'autoSendWarningEmailDays',
      header: 'Email Alert Warning',
      align: 'right' as const,
      cell: (row: TierExpiryPolicy) => <span className="font-mono text-slate-500">{row.autoSendWarningEmailDays} days prior</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Downgrade Grace Period & Expiration Policies"
        subtitle="Manage grace periods, points validity windows, soft downgrade rules, and automated expiration warnings."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Expiry Policy
          </Button>
        }
      />

      <Card title="Tier Expiration Policies Audit Table">
        <Table columns={columns} data={policies} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Tier Expiration Policy"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreatePolicy}>
              Save Policy
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreatePolicy} className="space-y-3 text-xs">
          <Input label="Policy Name Identifier" value={policyName} onChange={e => setPolicyName(e.target.value)} required />
          <Select
            label="Target Loyalty Tier"
            value={tierName}
            onChange={e => setTierName(e.target.value as any)}
            options={[
              { label: 'Bronze Tier', value: 'Bronze' },
              { label: 'Silver Tier', value: 'Silver' },
              { label: 'Gold Tier', value: 'Gold' },
              { label: 'Platinum Tier', value: 'Platinum' },
              { label: 'Diamond Tier', value: 'Diamond' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Downgrade Grace Period (Days)"
              type="number"
              value={gracePeriodDays}
              onChange={e => setGracePeriodDays(Number(e.target.value))}
              required
            />
            <Input
              label="Points Validity Window (Months)"
              type="number"
              value={pointsValidityMonths}
              onChange={e => setPointsValidityMonths(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
