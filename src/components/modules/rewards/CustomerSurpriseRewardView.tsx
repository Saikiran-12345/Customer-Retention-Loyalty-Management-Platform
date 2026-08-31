import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerSurpriseRewardService, SurpriseGiftCampaign } from '../../../services/customerSurpriseRewardService';
import { useNotifications, useModal } from '../../../hooks';
import { Sparkles, Plus, Gift, Cake } from 'lucide-react';

export const CustomerSurpriseRewardView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const gifts = useMemo(() => customerSurpriseRewardService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [giftTitle, setGiftTitle] = useState('');
  const [triggerEvent, setTriggerEvent] = useState<SurpriseGiftCampaign['triggerEvent']>('anniversary');
  const [rewardType, setRewardType] = useState<SurpriseGiftCampaign['rewardType']>('bonus_points');
  const [rewardAmount, setRewardAmount] = useState(500);

  const handleCreateGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftTitle.trim()) return;

    customerSurpriseRewardService.createSurpriseGift({
      giftTitle: giftTitle.trim(),
      triggerEvent,
      rewardType,
      rewardAmount: Number(rewardAmount),
      isActive: true,
    });

    addToast('success', 'Surprise Gift Created', `Saved surprise & delight gift "${giftTitle}".`);
    addModal.close();
    setGiftTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'giftTitle',
      header: 'Surprise & Delight Gift Campaign',
      sortable: true,
      cell: (row: SurpriseGiftCampaign) => <span className="font-bold text-slate-900 dark:text-white">{row.giftTitle}</span>,
    },
    {
      key: 'triggerEvent',
      header: 'Trigger Milestone',
      cell: (row: SurpriseGiftCampaign) => (
        <Badge variant="primary" size="sm">
          {row.triggerEvent.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'rewardType',
      header: 'Reward Type',
      align: 'center' as const,
      cell: (row: SurpriseGiftCampaign) => (
        <span className="font-bold font-mono text-emerald-600">
          {row.rewardType === 'bonus_points' ? `+${row.rewardAmount} PTS` : `$${row.rewardAmount} VOUCHER`}
        </span>
      ),
    },
    {
      key: 'totalGiftsAwarded',
      header: 'Gifts Awarded',
      align: 'right' as const,
      cell: (row: SurpriseGiftCampaign) => <span className="font-bold text-slate-900 dark:text-white">{row.totalGiftsAwarded}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Surprise & Delight Milestone Gifts"
        subtitle="Automate unexpected surprise rewards for customer account anniversaries, birthdays, and milestone purchases."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Surprise Gift
          </Button>
        }
      />

      <Card title="Surprise & Delight Gifts Audit Table">
        <Table columns={columns} data={gifts} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Surprise & Delight Gift Campaign"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateGift}>
              Save Gift
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateGift} className="space-y-3 text-xs">
          <Input label="Gift Campaign Title" value={giftTitle} onChange={e => setGiftTitle(e.target.value)} required />
          <Select
            label="Trigger Event Milestone"
            value={triggerEvent}
            onChange={e => setTriggerEvent(e.target.value as any)}
            options={[
              { label: 'Account Sign-up Anniversary', value: 'anniversary' },
              { label: 'Birthday Month Gift', value: 'birthday' },
              { label: 'Milestone Order Count', value: 'milestone_order' },
              { label: 'Random Act of Kindness', value: 'random_act_of_kindness' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Reward Type"
              value={rewardType}
              onChange={e => setRewardType(e.target.value as any)}
              options={[
                { label: 'Bonus Loyalty Points', value: 'bonus_points' },
                { label: 'Digital Gift Card Credit', value: 'gift_card' },
                { label: 'Free Sample Product', value: 'free_product' },
              ]}
            />
            <Input
              label="Reward Amount"
              type="number"
              value={rewardAmount}
              onChange={e => setRewardAmount(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
