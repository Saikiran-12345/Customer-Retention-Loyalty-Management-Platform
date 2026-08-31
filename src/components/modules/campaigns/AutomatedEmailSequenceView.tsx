import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { automatedEmailSequenceService, EmailDripSequence } from '../../../services/automatedEmailSequenceService';
import { useNotifications, useModal } from '../../../hooks';
import { Mail, Plus, Send, RefreshCw } from 'lucide-react';

export const AutomatedEmailSequenceView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const sequences = useMemo(() => automatedEmailSequenceService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [sequenceName, setSequenceName] = useState('');
  const [triggerEvent, setTriggerEvent] = useState<EmailDripSequence['triggerEvent']>('user_registered');
  const [totalStepsCount, setTotalStepsCount] = useState(3);

  const handleCreateSequence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sequenceName.trim()) return;

    automatedEmailSequenceService.createSequence({
      sequenceName: sequenceName.trim(),
      triggerEvent,
      totalStepsCount: Number(totalStepsCount),
      isActive: true,
    });

    addToast('success', 'Sequence Created', `Saved drip email sequence "${sequenceName}".`);
    addModal.close();
    setSequenceName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'sequenceName',
      header: 'Drip Email Sequence Campaign',
      sortable: true,
      cell: (row: EmailDripSequence) => <span className="font-bold text-slate-900 dark:text-white">{row.sequenceName}</span>,
    },
    {
      key: 'triggerEvent',
      header: 'Trigger Event',
      cell: (row: EmailDripSequence) => (
        <Badge variant="primary" size="sm">
          {row.triggerEvent.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'totalStepsCount',
      header: 'Drip Steps',
      align: 'center' as const,
      cell: (row: EmailDripSequence) => <span className="font-bold font-mono text-indigo-600">{row.totalStepsCount} steps</span>,
    },
    {
      key: 'totalEnrolledAccounts',
      header: 'Enrolled Members',
      align: 'center' as const,
      cell: (row: EmailDripSequence) => <span className="font-mono text-slate-600">{row.totalEnrolledAccounts}</span>,
    },
    {
      key: 'averageConversionRatePct',
      header: 'Avg Conversion',
      align: 'right' as const,
      cell: (row: EmailDripSequence) => <span className="font-bold font-mono text-emerald-600">{row.averageConversionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Automated Multi-Step Drip Email Sequence Campaign Builder"
        subtitle="Design automated multi-step email onboarding drips, abandoned cart recoveries, and post-purchase follow-ups."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Email Drip
          </Button>
        }
      />

      <Card title="Active Drip Email Sequences Table">
        <Table columns={columns} data={sequences} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Drip Email Sequence"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateSequence}>
              Save Sequence
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateSequence} className="space-y-3 text-xs">
          <Input label="Sequence Name" value={sequenceName} onChange={e => setSequenceName(e.target.value)} required />
          <Select
            label="Trigger Event"
            value={triggerEvent}
            onChange={e => setTriggerEvent(e.target.value as any)}
            options={[
              { label: 'New Member Registration', value: 'user_registered' },
              { label: 'First Purchase Completed', value: 'first_purchase' },
              { label: 'Abandoned Cart Trigger', value: 'abandoned_cart' },
              { label: 'Loyalty Tier Upgraded', value: 'tier_upgraded' },
            ]}
          />
          <Input
            label="Total Drip Email Steps"
            type="number"
            value={totalStepsCount}
            onChange={e => setTotalStepsCount(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
