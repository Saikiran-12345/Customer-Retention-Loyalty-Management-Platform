import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { campaignService } from '../../../services/campaignService';
import { Campaign, CampaignType, CampaignStatus } from '../../../types';
import { useNotifications, useModal } from '../../../hooks';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { Megaphone, Plus, TrendingUp, Target } from 'lucide-react';

export const CampaignsView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const campaigns = useMemo(() => campaignService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<CampaignType>('loyalty_promotion');
  const [targetSegment, setTargetSegment] = useState('loyal');
  const [budget, setBudget] = useState(1000);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    campaignService.create({
      name,
      code,
      description,
      type,
      status: 'active',
      targetSegment,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2024-12-31',
      budget,
      targetAudienceCount: 300,
      createdBy: 'Sarah Jenkins',
    });

    addToast('success', 'Campaign Created', `Created marketing campaign "${name}"`);
    addModal.close();
    setName('');
    setCode('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'name',
      header: 'Campaign',
      sortable: true,
      cell: (row: Campaign) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.name}</span>
          <span className="text-[11px] text-slate-400 font-mono">{row.code}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row: Campaign) => (
        <Badge variant={row.status === 'active' ? 'success' : 'default'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'conversionRate',
      header: 'Conv. Rate',
      align: 'right' as const,
      cell: (row: Campaign) => <span className="font-bold text-emerald-600">{row.conversionRate}%</span>,
    },
    {
      key: 'totalRevenueGenerated',
      header: 'Revenue Generated',
      align: 'right' as const,
      cell: (row: Campaign) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalRevenueGenerated)}</span>,
    },
    {
      key: 'roi',
      header: 'ROI',
      align: 'right' as const,
      cell: (row: Campaign) => <span className="font-bold text-indigo-600">+{row.roi}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing & Loyalty Campaigns"
        subtitle="Track targeted win-back campaigns, double points promotions, and conversion ROI."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Campaign
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {campaigns.map(cmp => (
          <Card key={cmp.id} className="p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">{cmp.name}</h4>
                <span className="text-xs text-slate-400 font-mono">{cmp.code}</span>
              </div>
              <Badge variant={cmp.status === 'active' ? 'success' : 'default'} size="sm">
                {cmp.status}
              </Badge>
            </div>

            <p className="text-xs text-slate-500">{cmp.description}</p>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t font-medium">
              <div>
                <span className="text-slate-400 block text-[10px]">CONVERSIONS</span>
                <span className="font-bold text-emerald-600">{cmp.conversionCount} ({cmp.conversionRate}%)</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">REVENUE</span>
                <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(cmp.totalRevenueGenerated)}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Campaign Performance Summary">
        <Table columns={columns} data={campaigns} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Marketing Campaign"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Launch Campaign
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <Input label="Campaign Name" value={name} onChange={e => setName(e.target.value)} required />
          <Input label="Campaign Code" value={code} onChange={e => setCode(e.target.value)} required placeholder="e.g. FALL-2X" />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Type"
              value={type}
              onChange={e => setType(e.target.value as CampaignType)}
              options={[
                { label: 'Loyalty Promotion', value: 'loyalty_promotion' },
                { label: 'Win-Back Offer', value: 'win_back' },
                { label: 'Re-engagement', value: 're_engagement' },
              ]}
            />
            <Input label="Budget ($)" type="number" value={budget} onChange={e => setBudget(Number(e.target.value))} />
          </div>
        </form>
      </Modal>
    </div>
  );
};
