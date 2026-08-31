import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { campaignAudienceSegmentService, CampaignAudienceSegment } from '../../../services/campaignAudienceSegmentService';
import { useNotifications, useModal } from '../../../hooks';
import { Users, Plus, Filter } from 'lucide-react';

export const CampaignAudienceSegmentView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const audiences = useMemo(() => campaignAudienceSegmentService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [segmentName, setSegmentName] = useState('');
  const [description, setDescription] = useState('');
  const [minSpendThreshold, setMinSpendThreshold] = useState(500);

  const handleCreateAudience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!segmentName.trim()) return;

    campaignAudienceSegmentService.createAudience({
      segmentName: segmentName.trim(),
      description: description.trim(),
      includedTierList: ['Silver', 'Gold', 'Platinum'],
      minSpendThreshold: Number(minSpendThreshold),
      maxChurnRiskScore: 50,
      estimatedAudienceSize: 210,
      isExclusionSegment: false,
    });

    addToast('success', 'Audience Segment Saved', `Created campaign target audience "${segmentName}".`);
    addModal.close();
    setSegmentName('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'segmentName',
      header: 'Campaign Audience Segment',
      sortable: true,
      cell: (row: CampaignAudienceSegment) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.segmentName}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'estimatedAudienceSize',
      header: 'Est. Reachable Members',
      align: 'center' as const,
      cell: (row: CampaignAudienceSegment) => <span className="font-bold font-mono text-indigo-600">{row.estimatedAudienceSize} members</span>,
    },
    {
      key: 'minSpendThreshold',
      header: 'Min Spend',
      align: 'right' as const,
      cell: (row: CampaignAudienceSegment) => <span className="font-mono text-slate-500">${row.minSpendThreshold}</span>,
    },
    {
      key: 'isExclusionSegment',
      header: 'Segment Type',
      align: 'right' as const,
      cell: (row: CampaignAudienceSegment) => (
        <Badge variant={row.isExclusionSegment ? 'danger' : 'primary'} size="sm">
          {row.isExclusionSegment ? 'EXCLUSION' : 'TARGET'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign Target Audience Segment Builder"
        subtitle="Build target audience definitions, tier filters, spend thresholds, and exclusion rules."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Audience Segment
          </Button>
        }
      />

      <Card title="Active Campaign Target Audiences Table">
        <Table columns={columns} data={audiences} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Campaign Target Audience"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateAudience}>
              Save Audience
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateAudience} className="space-y-3 text-xs">
          <Input label="Audience Segment Name" value={segmentName} onChange={e => setSegmentName(e.target.value)} required />
          <Input label="Description & Purpose" value={description} onChange={e => setDescription(e.target.value)} required />
          <Input
            label="Minimum Spend Threshold ($)"
            type="number"
            value={minSpendThreshold}
            onChange={e => setMinSpendThreshold(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
