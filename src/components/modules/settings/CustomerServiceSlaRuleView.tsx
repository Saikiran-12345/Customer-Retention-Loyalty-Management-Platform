import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerServiceSlaRuleService, ServiceSlaRule } from '../../../services/customerServiceSlaRuleService';
import { useNotifications, useModal } from '../../../hooks';
import { ShieldAlert, Plus, Clock, Headset } from 'lucide-react';

export const CustomerServiceSlaRuleView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => customerServiceSlaRuleService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleTitle, setRuleTitle] = useState('');
  const [customerTierTarget, setCustomerTierTarget] = useState<ServiceSlaRule['customerTierTarget']>('Gold');
  const [firstResponseTimeSlaHours, setFirstResponseTimeSlaHours] = useState(4);
  const [resolutionTimeSlaHours, setResolutionTimeSlaHours] = useState(12);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleTitle.trim()) return;

    customerServiceSlaRuleService.createRule({
      ruleTitle: ruleTitle.trim(),
      customerTierTarget,
      firstResponseTimeSlaHours: Number(firstResponseTimeSlaHours),
      resolutionTimeSlaHours: Number(resolutionTimeSlaHours),
      escalationChannel: 'email',
      autoAssignManager: true,
      isActive: true,
    });

    addToast('success', 'SLA Escalation Rule Saved', `Saved support SLA rule "${ruleTitle}".`);
    addModal.close();
    setRuleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleTitle',
      header: 'Support Ticket SLA Rule',
      sortable: true,
      cell: (row: ServiceSlaRule) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleTitle}</span>,
    },
    {
      key: 'customerTierTarget',
      header: 'Target Tier',
      cell: (row: ServiceSlaRule) => (
        <Badge variant="primary" size="sm">
          {row.customerTierTarget} TIER
        </Badge>
      ),
    },
    {
      key: 'firstResponseTimeSlaHours',
      header: 'First Response SLA',
      align: 'center' as const,
      cell: (row: ServiceSlaRule) => <span className="font-bold font-mono text-indigo-600">{row.firstResponseTimeSlaHours} hrs</span>,
    },
    {
      key: 'resolutionTimeSlaHours',
      header: 'Max Resolution SLA',
      align: 'center' as const,
      cell: (row: ServiceSlaRule) => <span className="font-bold font-mono text-emerald-600">{row.resolutionTimeSlaHours} hrs</span>,
    },
    {
      key: 'escalationChannel',
      header: 'Escalation Channel',
      align: 'right' as const,
      cell: (row: ServiceSlaRule) => (
        <Badge variant="warning" size="sm">
          {row.escalationChannel.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support Service Level Agreement (SLA) Escalation Rules"
        subtitle="Manage tiered support response times, ticket resolution SLAs, and automated management escalation channels."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Support SLA Rule
          </Button>
        }
      />

      <Card title="Support Ticket SLA Escalation Rules Audit Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Support Ticket SLA Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save SLA Rule
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Rule Title Identifier" value={ruleTitle} onChange={e => setRuleTitle(e.target.value)} required />
          <Select
            label="Target Customer Loyalty Tier"
            value={customerTierTarget}
            onChange={e => setCustomerTierTarget(e.target.value as any)}
            options={[
              { label: 'Bronze Tier', value: 'Bronze' },
              { label: 'Silver Tier', value: 'Silver' },
              { label: 'Gold Tier', value: 'Gold' },
              { label: 'Platinum Tier', value: 'Platinum' },
              { label: 'Diamond Tier', value: 'Diamond' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="First Response SLA (Hours)"
              type="number"
              value={firstResponseTimeSlaHours}
              onChange={e => setFirstResponseTimeSlaHours(Number(e.target.value))}
              required
            />
            <Input
              label="Max Resolution SLA (Hours)"
              type="number"
              value={resolutionTimeSlaHours}
              onChange={e => setResolutionTimeSlaHours(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
