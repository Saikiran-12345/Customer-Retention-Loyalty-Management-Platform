import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { loyaltyPromotionBroadcastService, PromotionBroadcastCampaign } from '../../../services/loyaltyPromotionBroadcastService';
import { useNotifications, useModal } from '../../../hooks';
import { Radio, Plus, Send, Zap } from 'lucide-react';

export const LoyaltyPromotionBroadcastView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const broadcasts = useMemo(() => loyaltyPromotionBroadcastService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [targetTierAudience, setTargetTierAudience] = useState<PromotionBroadcastCampaign['targetTierAudience']>('All Tiers');

  const handleCreateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle.trim()) return;

    loyaltyPromotionBroadcastService.createBroadcast({
      broadcastTitle: broadcastTitle.trim(),
      targetTierAudience,
      dispatchChannels: ['email', 'sms'],
    });

    addToast('success', 'Broadcast Dispatched', `Launched promotional broadcast "${broadcastTitle}".`);
    addModal.close();
    setBroadcastTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'broadcastTitle',
      header: 'Promotional Broadcast Title',
      sortable: true,
      cell: (row: PromotionBroadcastCampaign) => <span className="font-bold text-slate-900 dark:text-white">{row.broadcastTitle}</span>,
    },
    {
      key: 'targetTierAudience',
      header: 'Target Audience Tier',
      cell: (row: PromotionBroadcastCampaign) => <Badge variant="primary" size="sm">{row.targetTierAudience}</Badge>,
    },
    {
      key: 'totalRecipientsCount',
      header: 'Recipients Reached',
      align: 'center' as const,
      cell: (row: PromotionBroadcastCampaign) => <span className="font-bold font-mono text-indigo-600">{row.totalRecipientsCount}</span>,
    },
    {
      key: 'redemptionRatePct',
      header: 'Promo Redemption Rate',
      align: 'right' as const,
      cell: (row: PromotionBroadcastCampaign) => <span className="font-bold font-mono text-emerald-600">{row.redemptionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Promotion Multi-Channel Broadcast Center"
        subtitle="Broadcast instant loyalty promotions, flash sale announcements, and tier double-points offers across channels."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Broadcast
          </Button>
        }
      />

      <Card title="Promotional Broadcast Campaigns Table">
        <Table columns={columns} data={broadcasts} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Multi-Channel Broadcast"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateBroadcast}>
              Launch Broadcast
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateBroadcast} className="space-y-3 text-xs">
          <Input label="Broadcast Title" value={broadcastTitle} onChange={e => setBroadcastTitle(e.target.value)} required />
          <Select
            label="Target Audience Tier Filter"
            value={targetTierAudience}
            onChange={e => setTargetTierAudience(e.target.value as any)}
            options={[
              { label: 'All Loyalty Tiers', value: 'All Tiers' },
              { label: 'Silver Tier & Above', value: 'Silver+' },
              { label: 'Gold Tier & Above', value: 'Gold+' },
              { label: 'VIP Diamond Members Only', value: 'VIP Diamond' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
