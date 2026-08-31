import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { milestoneAnniversaryService, AnniversaryMilestoneRule } from '../../../services/milestoneAnniversaryService';
import { useNotifications, useModal } from '../../../hooks';
import { Calendar, Plus, Cake, Gift } from 'lucide-react';

export const MilestoneAnniversaryView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => milestoneAnniversaryService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [milestoneYears, setMilestoneYears] = useState(1);
  const [rewardType, setRewardType] = useState<AnniversaryMilestoneRule['rewardType']>('bonus_points');
  const [rewardValue, setRewardValue] = useState(500);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();

    milestoneAnniversaryService.createRule({
      milestoneYears: Number(milestoneYears),
      rewardType,
      rewardValue: Number(rewardValue),
      messageTemplate: `Happy ${milestoneYears}-Year Anniversary Bonus Gift!`,
      isActive: true,
    });

    addToast('success', 'Anniversary Rule Saved', `Saved ${milestoneYears}-year milestone anniversary reward.`);
    addModal.close();
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'milestoneYears',
      header: 'Milestone Tenure',
      sortable: true,
      cell: (row: AnniversaryMilestoneRule) => (
        <span className="font-bold text-slate-900 dark:text-white">{row.milestoneYears} Year Anniversary</span>
      ),
    },
    {
      key: 'rewardType',
      header: 'Reward Type',
      cell: (row: AnniversaryMilestoneRule) => (
        <Badge variant="primary" size="sm">
          {row.rewardType.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'rewardValue',
      header: 'Reward Value',
      align: 'center' as const,
      cell: (row: AnniversaryMilestoneRule) => (
        <span className="font-bold font-mono text-emerald-600">
          {row.rewardType === 'bonus_points' ? `+${row.rewardValue} PTS` : `$${row.rewardValue} VOUCHER`}
        </span>
      ),
    },
    {
      key: 'totalTriggered',
      header: 'Total Awarded',
      align: 'right' as const,
      cell: (row: AnniversaryMilestoneRule) => <span className="font-bold text-slate-900 dark:text-white">{row.totalTriggered}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Sign-Up & Membership Anniversary Milestone Rewards"
        subtitle="Automate loyalty anniversary gifts, 1-year/2-year tenure bonuses, and special milestone celebrations."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Anniversary Milestone
          </Button>
        }
      />

      <Card title="Membership Anniversary Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Anniversary Milestone Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Milestone
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input
            label="Tenure Milestone (Years)"
            type="number"
            value={milestoneYears}
            onChange={e => setMilestoneYears(Number(e.target.value))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Reward Type"
              value={rewardType}
              onChange={e => setRewardType(e.target.value as any)}
              options={[
                { label: 'Bonus Loyalty Points', value: 'bonus_points' },
                { label: 'Gift Card Store Credit', value: 'gift_card' },
                { label: 'Exclusive Badge Unlock', value: 'exclusive_badge' },
              ]}
            />
            <Input
              label="Reward Value"
              type="number"
              value={rewardValue}
              onChange={e => setRewardValue(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
