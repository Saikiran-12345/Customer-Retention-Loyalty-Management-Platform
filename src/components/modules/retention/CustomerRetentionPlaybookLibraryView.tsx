import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { customerRetentionPlaybookLibraryService, RetentionPlaybookLibraryItem } from '../../../services/customerRetentionPlaybookLibraryService';
import { useNotifications, useModal } from '../../../hooks';
import { BookOpen, Plus, ShieldCheck, Zap, Award } from 'lucide-react';

export const CustomerRetentionPlaybookLibraryView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const playbooks = useMemo(() => customerRetentionPlaybookLibraryService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [playbookTitle, setPlaybookTitle] = useState('');
  const [targetRiskSegment, setTargetRiskSegment] = useState('');
  const [actionIncentiveGranted, setActionIncentiveGranted] = useState('');

  const handleCreatePlaybook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playbookTitle.trim()) return;

    customerRetentionPlaybookLibraryService.createPlaybook({
      playbookCode: `PB-CUSTOM-${Date.now().toString().substring(7)}`,
      playbookTitle: playbookTitle.trim(),
      targetRiskSegment: targetRiskSegment.trim() || 'All At-Risk Members',
      triggerEventCondition: 'Inactivity >= 45 Days',
      actionIncentiveGranted: actionIncentiveGranted.trim() || '15% Off Discount Coupon',
      isActive: true,
    });

    addToast('success', 'Playbook Added', `Saved retention playbook "${playbookTitle}".`);
    addModal.close();
    setPlaybookTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'playbookTitle',
      header: 'Retention Playbook Title',
      sortable: true,
      cell: (row: RetentionPlaybookLibraryItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.playbookTitle}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.playbookCode}</span>
        </div>
      ),
    },
    {
      key: 'targetRiskSegment',
      header: 'Target Churn Segment',
      cell: (row: RetentionPlaybookLibraryItem) => <Badge variant="primary" size="sm">{row.targetRiskSegment}</Badge>,
    },
    {
      key: 'actionIncentiveGranted',
      header: 'Incentive Granted',
      cell: (row: RetentionPlaybookLibraryItem) => <span className="font-mono text-xs text-emerald-600 font-bold">{row.actionIncentiveGranted}</span>,
    },
    {
      key: 'historicalSuccessRatePct',
      header: 'Success Rate %',
      align: 'center' as const,
      cell: (row: RetentionPlaybookLibraryItem) => <span className="font-bold font-mono text-emerald-600">{row.historicalSuccessRatePct}%</span>,
    },
    {
      key: 'totalExecutionsCount',
      header: 'Executions Count',
      align: 'right' as const,
      cell: (row: RetentionPlaybookLibraryItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.totalExecutionsCount}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Retention Playbook Master Library & Automation Registry"
        subtitle="Manage retention playbooks, automated triggers, incentive vouchers, and historical mitigation success rates."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Retention Playbook
          </Button>
        }
      />

      <Card title="Retention Playbooks Master Table">
        <Table columns={columns} data={playbooks} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Retention Playbook"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreatePlaybook}>
              Save Playbook
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreatePlaybook} className="space-y-3 text-xs">
          <Input label="Playbook Title" value={playbookTitle} onChange={e => setPlaybookTitle(e.target.value)} required />
          <Input label="Target Churn Risk Segment" value={targetRiskSegment} onChange={e => setTargetRiskSegment(e.target.value)} placeholder="Gold & Platinum Tier" required />
          <Input label="Action Incentive Granted" value={actionIncentiveGranted} onChange={e => setActionIncentiveGranted(e.target.value)} placeholder="20% Off Coupon" required />
        </form>
      </Modal>
    </div>
  );
};
