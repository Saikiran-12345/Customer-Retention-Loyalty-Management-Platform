import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { loyaltyTierPerpetualLockManagerService, TierLockManagerRecord } from '../../../services/loyaltyTierPerpetualLockManagerService';
import { useNotifications, useModal } from '../../../hooks';
import { Lock, Award, ShieldCheck, Crown, Plus } from 'lucide-react';

export const LoyaltyTierPerpetualLockManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const locks = useMemo(() => loyaltyTierPerpetualLockManagerService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [customerCode, setCustomerCode] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [lockedTier, setLockedTier] = useState<TierLockManagerRecord['lockedTier']>('Diamond VIP');

  const handleGrantLock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    loyaltyTierPerpetualLockManagerService.grantLock({
      customerCode: customerCode.trim() || 'CUST-1001',
      customerName: customerName.trim(),
      lockedTier,
      qualificationReason: 'executive_courtesy_override',
      grantedByAdmin: 'Super Admin (Saikiran)',
    });

    addToast('success', 'Perpetual Lock Granted', `Granted lifetime ${lockedTier} lock to ${customerName}.`);
    addModal.close();
    setCustomerName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'VIP Member Account',
      sortable: true,
      cell: (row: TierLockManagerRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'lockedTier',
      header: 'Locked Tier Guarantee',
      cell: (row: TierLockManagerRecord) => (
        <Badge variant="warning" size="sm">
          👑 {row.lockedTier}
        </Badge>
      ),
    },
    {
      key: 'qualificationReason',
      header: 'Qualification Reason',
      cell: (row: TierLockManagerRecord) => (
        <Badge variant="primary" size="sm">
          {row.qualificationReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'grantedByAdmin',
      header: 'Granted By',
      align: 'right' as const,
      cell: (row: TierLockManagerRecord) => <span className="font-mono text-xs text-slate-500">{row.grantedByAdmin}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="VIP Member Lifetime Tier Protection & Executive Courtesy Lock Manager"
        subtitle="Manage lifetime tier locks granted for high spend milestones, 5-year loyalty anniversaries, or admin courtesy overrides."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            Grant Tier Lock
          </Button>
        }
      />

      <Card title="Lifetime Tier Locks Table">
        <Table columns={columns} data={locks} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Grant Lifetime Tier Lock"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleGrantLock}>
              Grant Lock
            </Button>
          </>
        }
      >
        <form onSubmit={handleGrantLock} className="space-y-3 text-xs">
          <Input label="Customer Code" value={customerCode} onChange={e => setCustomerCode(e.target.value)} placeholder="CUST-1001" required />
          <Input label="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} required />
          <Select
            label="Locked Tier Guarantee"
            value={lockedTier}
            onChange={e => setLockedTier(e.target.value as any)}
            options={[
              { label: 'Diamond VIP Tier', value: 'Diamond VIP' },
              { label: 'Platinum Executive Tier', value: 'Platinum Executive' },
              { label: 'Gold Premier Tier', value: 'Gold Premier' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
