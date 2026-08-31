import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { workflowAutomationService, WorkflowRule } from '../../../services/workflowAutomationService';
import { customerService } from '../../../services/customerService';
import { evaluateWorkflowRules } from '../../../utils/workflowAutomationEngine';
import { useNotifications, useModal } from '../../../hooks';
import { Zap, Plus, Play, Check } from 'lucide-react';

export const WorkflowAutomationView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => workflowAutomationService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);
  const evaluations = useMemo(() => evaluateWorkflowRules(customers, rules), [customers, rules]);

  const addModal = useModal();
  const [name, setName] = useState('');
  const [triggerEvent, setTriggerEvent] = useState<WorkflowRule['triggerEvent']>('churn_risk_high');
  const [actionType, setActionType] = useState<WorkflowRule['actionType']>('issue_coupon');

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    workflowAutomationService.createWorkflow({
      name: name.trim(),
      triggerEvent,
      actionType,
      actionPayload: { createdBy: 'Admin' },
      isActive: true,
    });

    addToast('success', 'Workflow Rule Created', `Saved automated workflow trigger "${name}".`);
    addModal.close();
    setName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'name',
      header: 'Automated Workflow Identifier',
      sortable: true,
      cell: (row: WorkflowRule) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.name}</span>
          <span className="text-[11px] text-slate-400">Trigger: {row.triggerEvent} &rarr; Action: {row.actionType}</span>
        </div>
      ),
    },
    {
      key: 'totalExecutions',
      header: 'Total Executions',
      align: 'center' as const,
      cell: (row: WorkflowRule) => <span className="font-bold font-mono text-indigo-600">{row.totalExecutions}</span>,
    },
    {
      key: 'matched',
      header: 'Currently Eligible',
      align: 'center' as const,
      cell: (row: WorkflowRule) => {
        const ev = evaluations.find(e => e.ruleId === row.id);
        return <span className="font-bold text-emerald-600">{ev ? ev.triggeredCount : 0} members</span>;
      },
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: WorkflowRule) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'RUNNING' : 'PAUSED'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Automated Workflow Triggers & Event Engine"
        subtitle="Configure event-driven automation rules to issue coupons, grant bonus points, and dispatch emails automatically."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Workflow Rule
          </Button>
        }
      />

      <Card title="Active Automated Workflows Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Automated Workflow Trigger"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateWorkflow}>
              Save Workflow
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateWorkflow} className="space-y-3 text-xs">
          <Input label="Workflow Identifier Name" value={name} onChange={e => setName(e.target.value)} required />
          <Select
            label="Trigger Event"
            value={triggerEvent}
            onChange={e => setTriggerEvent(e.target.value as any)}
            options={[
              { label: 'High Churn Risk Trigger', value: 'churn_risk_high' },
              { label: 'Loyalty Tier Upgraded', value: 'tier_upgraded' },
              { label: 'CSAT NPS Detractor Alert', value: 'nps_detractor' },
              { label: 'Loyalty Points Expiring', value: 'points_expiring' },
              { label: 'First Purchase Completed', value: 'first_order_completed' },
            ]}
          />
          <Select
            label="Automated Action Type"
            value={actionType}
            onChange={e => setActionType(e.target.value as any)}
            options={[
              { label: 'Issue Discount Coupon Voucher', value: 'issue_coupon' },
              { label: 'Grant Bonus Loyalty Points', value: 'grant_points' },
              { label: 'Dispatch Automated Email', value: 'send_email' },
              { label: 'Create Team Task', value: 'create_task' },
              { label: 'Broadcast Webhook Payload', value: 'trigger_webhook' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
