import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { campaignVariantSplitterService, CampaignVariant } from '../../../services/campaignVariantSplitterService';
import { evaluateABTestWinners, ABWinnerResult } from '../../../utils/campaignVariantWinnerEngine';
import { useNotifications, useModal } from '../../../hooks';
import { Split, Plus, Trophy, Sparkles } from 'lucide-react';

export const CampaignVariantWinnerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tests = useMemo(() => campaignVariantSplitterService.getAll(), [refreshTrigger]);
  const evaluations = useMemo(() => evaluateABTestWinners(tests), [tests]);
  const addModal = useModal();

  const [testTitle, setTestTitle] = useState('');
  const [variantASubject, setVariantASubject] = useState('');
  const [variantBSubject, setVariantBSubject] = useState('');

  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testTitle.trim()) return;

    campaignVariantSplitterService.createTest({
      testTitle: testTitle.trim(),
      variantASubject: variantASubject.trim(),
      variantBSubject: variantBSubject.trim(),
      isAutoWinnerPromoted: true,
    });

    addToast('success', 'A/B Test Created', `Started split test "${testTitle}".`);
    addModal.close();
    setTestTitle('');
    setVariantASubject('');
    setVariantBSubject('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'testTitle',
      header: 'Campaign A/B Split Test',
      sortable: true,
      cell: (row: CampaignVariant) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.testTitle}</span>
          <span className="text-[11px] text-slate-400">A: {row.variantASubject} | B: {row.variantBSubject}</span>
        </div>
      ),
    },
    {
      key: 'variantAOpenRatePct',
      header: 'Variant A Open %',
      align: 'center' as const,
      cell: (row: CampaignVariant) => <span className="font-mono text-slate-600">{row.variantAOpenRatePct}%</span>,
    },
    {
      key: 'variantBOpenRatePct',
      header: 'Variant B Open %',
      align: 'center' as const,
      cell: (row: CampaignVariant) => <span className="font-mono text-indigo-600 font-bold">{row.variantBOpenRatePct}%</span>,
    },
    {
      key: 'winningVariant',
      header: 'Statistical Winner',
      align: 'right' as const,
      cell: (row: CampaignVariant) => (
        <Badge variant={row.winningVariant === 'Variant B' || row.winningVariant === 'Variant A' ? 'success' : 'default'} size="sm">
          🏆 {row.winningVariant}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign A/B Test Variant Splitter & Auto-Winner Engine"
        subtitle="Split test subject lines, discount offers, and dispatch times with automated statistical significance winner selection."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Split Test
          </Button>
        }
      />

      <Card title="A/B Split Test Experiments Matrix">
        <Table columns={columns} data={tests} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Campaign A/B Split Test"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTest}>
              Start Split Test
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTest} className="space-y-3 text-xs">
          <Input label="Experiment Title" value={testTitle} onChange={e => setTestTitle(e.target.value)} required />
          <Input label="Variant A Subject Line" value={variantASubject} onChange={e => setVariantASubject(e.target.value)} required />
          <Input label="Variant B Subject Line" value={variantBSubject} onChange={e => setVariantBSubject(e.target.value)} required />
        </form>
      </Modal>
    </div>
  );
};
