import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { referralIncentiveTierService, ReferralIncentiveTier } from '../../../services/referralIncentiveTierService';
import { useNotifications, useModal } from '../../../hooks';
import { Award, Plus, Users, Gift } from 'lucide-react';

export const ReferralIncentiveTierView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tiers = useMemo(() => referralIncentiveTierService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [tierName, setTierName] = useState('');
  const [minSuccessfulReferrals, setMinSuccessfulReferrals] = useState(5);
  const [referrerBonusPoints, setReferrerBonusPoints] = useState(500);

  const handleCreateTier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tierName.trim()) return;

    referralIncentiveTierService.createTier({
      tierName: tierName.trim(),
      minSuccessfulReferrals: Number(minSuccessfulReferrals),
      referrerBonusPoints: Number(referrerBonusPoints),
      refereeDiscountPct: 15,
      isVIPExclusive: false,
    });

    addToast('success', 'Referral Tier Created', `Saved advocate tier "${tierName}".`);
    addModal.close();
    setTierName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'tierName',
      header: 'Advocate Referral Tier',
      sortable: true,
      cell: (row: ReferralIncentiveTier) => <span className="font-bold text-slate-900 dark:text-white">{row.tierName}</span>,
    },
    {
      key: 'minSuccessfulReferrals',
      header: 'Min Referrals Required',
      align: 'center' as const,
      cell: (row: ReferralIncentiveTier) => <span className="font-bold font-mono text-indigo-600">{row.minSuccessfulReferrals} referrals</span>,
    },
    {
      key: 'referrerBonusPoints',
      header: 'Advocate Bonus Points',
      align: 'center' as const,
      cell: (row: ReferralIncentiveTier) => <span className="font-bold font-mono text-emerald-600">+{row.referrerBonusPoints} PTS</span>,
    },
    {
      key: 'refereeDiscountPct',
      header: 'Friend Discount Offer',
      align: 'right' as const,
      cell: (row: ReferralIncentiveTier) => <span className="font-bold text-amber-600">{row.refereeDiscountPct}% OFF</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tiered Advocate Referral Incentive Rules & Commission Matrix"
        subtitle="Configure progressive reward tiers for customer advocates based on successful friend referral volume."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Advocate Tier
          </Button>
        }
      />

      <Card title="Referral Advocate Tiers Table">
        <Table columns={columns} data={tiers} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Advocate Referral Tier"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTier}>
              Save Tier
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTier} className="space-y-3 text-xs">
          <Input label="Advocate Tier Name" value={tierName} onChange={e => setTierName(e.target.value)} required />
          <Input
            label="Minimum Successful Referrals Required"
            type="number"
            value={minSuccessfulReferrals}
            onChange={e => setMinSuccessfulReferrals(Number(e.target.value))}
            required
          />
          <Input
            label="Advocate Bonus Points Awarded"
            type="number"
            value={referrerBonusPoints}
            onChange={e => setReferrerBonusPoints(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
