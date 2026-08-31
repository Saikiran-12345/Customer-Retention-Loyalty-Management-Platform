import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerLoyaltyGamificationService, GamificationBadge } from '../../../services/customerLoyaltyGamificationService';
import { useNotifications, useModal } from '../../../hooks';
import { Award, Plus, Flame, Star, Crown } from 'lucide-react';

export const LoyaltyGamificationView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const badges = useMemo(() => customerLoyaltyGamificationService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [badgeTitle, setBadgeTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GamificationBadge['category']>('purchase_streak');
  const [bonusPointsReward, setBonusPointsReward] = useState(300);

  const handleCreateBadge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeTitle.trim()) return;

    customerLoyaltyGamificationService.addBadge({
      badgeTitle: badgeTitle.trim(),
      description: description.trim(),
      category,
      iconName: 'Award',
      bonusPointsReward: Number(bonusPointsReward),
      requiredTargetValue: 3,
    });

    addToast('success', 'Badge Challenge Created', `Saved gamification badge "${badgeTitle}".`);
    addModal.close();
    setBadgeTitle('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'badgeTitle',
      header: 'Gamification Badge Challenge',
      sortable: true,
      cell: (row: GamificationBadge) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.badgeTitle}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: GamificationBadge) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'bonusPointsReward',
      header: 'Points Bonus Reward',
      align: 'center' as const,
      cell: (row: GamificationBadge) => <span className="font-bold font-mono text-emerald-600">+{row.bonusPointsReward} pts</span>,
    },
    {
      key: 'unlockedCount',
      header: 'Unlocked Members',
      align: 'center' as const,
      cell: (row: GamificationBadge) => <span className="font-bold font-mono text-indigo-600">{row.unlockedCount}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Gamification Badges, Achievements & Challenges"
        subtitle="Manage customer achievement badges, streak challenges, referral rewards, and milestone bonus points."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Badge Challenge
          </Button>
        }
      />

      <Card title="Active Gamification Badges Table">
        <Table columns={columns} data={badges} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Gamification Badge Challenge"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateBadge}>
              Save Badge
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateBadge} className="space-y-3 text-xs">
          <Input label="Badge Title" value={badgeTitle} onChange={e => setBadgeTitle(e.target.value)} required />
          <Input label="Description & Unlock Rules" value={description} onChange={e => setDescription(e.target.value)} required />
          <Select
            label="Challenge Category"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'Purchase Streak Master', value: 'purchase_streak' },
              { label: 'Referral Champion', value: 'referral_champion' },
              { label: 'CSAT Feedback Hero', value: 'csat_promoter' },
              { label: 'VIP Spender', value: 'vip_spender' },
            ]}
          />
          <Input
            label="Bonus Points Reward"
            type="number"
            value={bonusPointsReward}
            onChange={e => setBonusPointsReward(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
