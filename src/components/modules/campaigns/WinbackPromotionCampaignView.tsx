import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { winbackPromotionCampaignService, WinbackCampaignRule } from '../../../services/winbackPromotionCampaignService';
import { useNotifications, useModal } from '../../../hooks';
import { RefreshCw, Plus, Gift, Tag } from 'lucide-react';

export const WinbackPromotionCampaignView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const campaigns = useMemo(() => winbackPromotionCampaignService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [campaignTitle, setCampaignTitle] = useState('');
  const [inactivityThresholdDays, setInactivityThresholdDays] = useState(60);
  const [offerDiscountPct, setOfferDiscountPct] = useState(20);
  const [bonusPointsIncentive, setBonusPointsIncentive] = useState(300);

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignTitle.trim()) return;

    winbackPromotionCampaignService.createCampaign({
      campaignTitle: campaignTitle.trim(),
      inactivityThresholdDays: Number(inactivityThresholdDays),
      offerDiscountPct: Number(offerDiscountPct),
      bonusPointsIncentive: Number(bonusPointsIncentive),
      expiryDays: 14,
      isActive: true,
    });

    addToast('success', 'Win-Back Campaign Saved', `Saved re-engagement rule "${campaignTitle}".`);
    addModal.close();
    setCampaignTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Win-Back Re-engagement Campaign',
      sortable: true,
      cell: (row: WinbackCampaignRule) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'inactivityThresholdDays',
      header: 'Inactivity Trigger',
      align: 'center' as const,
      cell: (row: WinbackCampaignRule) => <span className="font-bold font-mono text-indigo-600">{row.inactivityThresholdDays} days</span>,
    },
    {
      key: 'offerDiscountPct',
      header: 'Offer Discount',
      align: 'center' as const,
      cell: (row: WinbackCampaignRule) => <span className="font-bold font-mono text-emerald-600">{row.offerDiscountPct}% OFF</span>,
    },
    {
      key: 'bonusPointsIncentive',
      header: 'Bonus Points',
      align: 'center' as const,
      cell: (row: WinbackCampaignRule) => <span className="font-mono text-slate-500">+{row.bonusPointsIncentive} pts</span>,
    },
    {
      key: 'totalReengagedAccounts',
      header: 'Re-engaged Accounts',
      align: 'right' as const,
      cell: (row: WinbackCampaignRule) => <span className="font-bold text-emerald-600">{row.totalReengagedAccounts} accounts</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Automated Win-Back Promotion Campaigns & Re-engagement Triggers"
        subtitle="Target dormant customer accounts based on inactivity duration thresholds, offer discount codes, and bonus points."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Win-Back Campaign
          </Button>
        }
      />

      <Card title="Active Win-Back Campaigns Audit Table">
        <Table columns={columns} data={campaigns} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Win-Back Campaign"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateCampaign}>
              Save Campaign
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateCampaign} className="space-y-3 text-xs">
          <Input label="Campaign Title" value={campaignTitle} onChange={e => setCampaignTitle(e.target.value)} required />
          <Input
            label="Inactivity Duration Threshold (Days)"
            type="number"
            value={inactivityThresholdDays}
            onChange={e => setInactivityThresholdDays(Number(e.target.value))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Offer Discount (%)"
              type="number"
              value={offerDiscountPct}
              onChange={e => setOfferDiscountPct(Number(e.target.value))}
              required
            />
            <Input
              label="Bonus Points Incentive"
              type="number"
              value={bonusPointsIncentive}
              onChange={e => setBonusPointsIncentive(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
