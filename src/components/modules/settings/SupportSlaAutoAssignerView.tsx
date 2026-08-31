import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { supportSlaAutoAssignerService, TicketAutoAssignRule } from '../../../services/supportSlaAutoAssignerService';
import { useNotifications, useModal } from '../../../hooks';
import { Headset, Plus, Clock, UserCheck } from 'lucide-react';

export const SupportSlaAutoAssignerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => supportSlaAutoAssignerService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleTitle, setRuleTitle] = useState('');
  const [tierTarget, setTierTarget] = useState<TicketAutoAssignRule['tierTarget']>('Diamond');
  const [autoEscalateAfterMinutes, setAutoEscalateAfterMinutes] = useState(15);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleTitle.trim()) return;

    supportSlaAutoAssignerService.createRule({
      ruleTitle: ruleTitle.trim(),
      tierTarget,
      assignedAgentGroup: 'VIP Concierge Team',
      autoEscalateAfterMinutes: Number(autoEscalateAfterMinutes),
      isActive: true,
    });

    addToast('success', 'Auto-Assigner Rule Saved', `Saved support ticket routing rule "${ruleTitle}".`);
    addModal.close();
    setRuleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleTitle',
      header: 'Support Routing & Auto-Assigner Rule',
      sortable: true,
      cell: (row: TicketAutoAssignRule) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleTitle}</span>,
    },
    {
      key: 'tierTarget',
      header: 'Target Tier',
      cell: (row: TicketAutoAssignRule) => <Badge variant="primary" size="sm">{row.tierTarget}</Badge>,
    },
    {
      key: 'assignedAgentGroup',
      header: 'Assigned Agent Team',
      cell: (row: TicketAutoAssignRule) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.assignedAgentGroup}</span>,
    },
    {
      key: 'autoEscalateAfterMinutes',
      header: 'Escalation Timer',
      align: 'right' as const,
      cell: (row: TicketAutoAssignRule) => <span className="font-bold font-mono text-emerald-600">{row.autoEscalateAfterMinutes} mins</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Ticket SLA Escalation Auto-Assigner & Smart Routing Matrix"
        subtitle="Route tickets to specialist support groups based on customer tier status and SLA escalation timers."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Routing Rule
          </Button>
        }
      />

      <Card title="Support Ticket Routing Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Ticket Routing Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Rule
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Routing Rule Title" value={ruleTitle} onChange={e => setRuleTitle(e.target.value)} required />
          <Select
            label="Target Loyalty Tier"
            value={tierTarget}
            onChange={e => setTierTarget(e.target.value as any)}
            options={[
              { label: 'Diamond Tier VIP', value: 'Diamond' },
              { label: 'Platinum Tier VIP', value: 'Platinum' },
              { label: 'Gold Tier Members', value: 'Gold' },
              { label: 'All Customer Tiers', value: 'All' },
            ]}
          />
          <Input
            label="Auto-Escalate After (Minutes)"
            type="number"
            value={autoEscalateAfterMinutes}
            onChange={e => setAutoEscalateAfterMinutes(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
