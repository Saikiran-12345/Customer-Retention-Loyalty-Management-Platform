import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { customerSatisfactionTargetService, CSATSlaTarget } from '../../../services/customerSatisfactionTargetService';
import { useNotifications, useModal } from '../../../hooks';
import { Target, Plus, ShieldAlert } from 'lucide-react';

export const CSATSatisfactionTargetView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const targets = useMemo(() => customerSatisfactionTargetService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [targetName, setTargetName] = useState('');
  const [minCsatRatingTarget, setMinCsatRatingTarget] = useState(4.5);
  const [minNpsScoreTarget, setMinNpsScoreTarget] = useState(50);
  const [maxResponseTimeHours, setMaxResponseTimeHours] = useState(4);
  const [minResolutionRatePct, setMinResolutionRatePct] = useState(95);

  const handleCreateTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName.trim()) return;

    customerSatisfactionTargetService.createTarget({
      targetName: targetName.trim(),
      minCsatRatingTarget: Number(minCsatRatingTarget),
      minNpsScoreTarget: Number(minNpsScoreTarget),
      maxResponseTimeHours: Number(maxResponseTimeHours),
      minResolutionRatePct: Number(minResolutionRatePct),
      isStrictEnforcement: true,
    });

    addToast('success', 'SLA Target Created', `Saved CSAT SLA benchmark "${targetName}".`);
    addModal.close();
    setTargetName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'targetName',
      header: 'Service SLA Benchmark Target',
      sortable: true,
      cell: (row: CSATSlaTarget) => <span className="font-bold text-slate-900 dark:text-white">{row.targetName}</span>,
    },
    {
      key: 'minCsatRatingTarget',
      header: 'Min CSAT Target',
      align: 'center' as const,
      cell: (row: CSATSlaTarget) => <span className="font-bold font-mono text-indigo-600">{row.minCsatRatingTarget} / 5</span>,
    },
    {
      key: 'minNpsScoreTarget',
      header: 'Min NPS Target',
      align: 'center' as const,
      cell: (row: CSATSlaTarget) => <span className="font-bold font-mono text-emerald-600">+{row.minNpsScoreTarget}</span>,
    },
    {
      key: 'maxResponseTimeHours',
      header: 'Max Response SLA',
      align: 'right' as const,
      cell: (row: CSATSlaTarget) => <span className="font-mono text-slate-500">{row.maxResponseTimeHours} hrs</span>,
    },
    {
      key: 'minResolutionRatePct',
      header: 'Target Resolution Rate',
      align: 'right' as const,
      cell: (row: CSATSlaTarget) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.minResolutionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSAT Service Level Agreement (SLA) Targets & KPI Benchmarks"
        subtitle="Establish target CSAT ratings, NPS score benchmarks, response time SLAs, and first-contact resolution rates."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New SLA Benchmark
          </Button>
        }
      />

      <Card title="CSAT SLA Benchmark Configurator Table">
        <Table columns={columns} data={targets} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create CSAT SLA Benchmark Target"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTarget}>
              Save Benchmark
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTarget} className="space-y-3 text-xs">
          <Input label="Target Benchmark Name" value={targetName} onChange={e => setTargetName(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Minimum CSAT Target (1 - 5)"
              type="number"
              step="0.1"
              value={minCsatRatingTarget}
              onChange={e => setMinCsatRatingTarget(Number(e.target.value))}
              required
            />
            <Input
              label="Minimum Net Promoter Score Target"
              type="number"
              value={minNpsScoreTarget}
              onChange={e => setMinNpsScoreTarget(Number(e.target.value))}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Max Support Response SLA (Hours)"
              type="number"
              value={maxResponseTimeHours}
              onChange={e => setMaxResponseTimeHours(Number(e.target.value))}
              required
            />
            <Input
              label="Minimum Ticket Resolution Rate (%)"
              type="number"
              value={minResolutionRatePct}
              onChange={e => setMinResolutionRatePct(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
