import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerSegmentRuleService, DynamicSegmentRule } from '../../../services/customerSegmentRuleService';
import { customerService } from '../../../services/customerService';
import { evaluateDynamicSegmentRules } from '../../../utils/customerSegmentationRuleEvaluator';
import { useNotifications, useModal } from '../../../hooks';
import { Plus, Filter, Sparkles, CheckCircle } from 'lucide-react';

export const CustomerSegmentRuleManager: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => customerSegmentRuleService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);

  const evaluations = useMemo(() => evaluateDynamicSegmentRules(customers, rules), [customers, rules]);

  const addModal = useModal();
  const [name, setName] = useState('');
  const [targetSegment, setTargetSegment] = useState<DynamicSegmentRule['targetSegment']>('vip');
  const [description, setDescription] = useState('');
  const [minSpend, setMinSpend] = useState(1000);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    customerSegmentRuleService.createRule({
      name,
      targetSegment,
      description,
      minSpend: Number(minSpend),
      isActive: true,
    });

    addToast('success', 'Segment Rule Created', `Saved segment rule "${name}"`);
    addModal.close();
    setName('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'name',
      header: 'Rule Name',
      sortable: true,
      cell: (row: DynamicSegmentRule) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.name}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'targetSegment',
      header: 'Target Segment',
      cell: (row: DynamicSegmentRule) => (
        <Badge variant="primary" size="sm">
          {row.targetSegment.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'matches',
      header: 'Matching Members',
      cell: (row: DynamicSegmentRule) => {
        const ev = evaluations.find(e => e.ruleId === row.id);
        return <span className="font-bold text-indigo-600 font-mono">{ev ? ev.matchedCustomersCount : 0} members</span>;
      },
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: DynamicSegmentRule) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dynamic Customer Segment Criteria Rules Manager"
        subtitle="Define dynamic expression rules for automatically assigning customer segment tags."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Segment Rule
          </Button>
        }
      />

      <Card title="Active Segment Expression Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Customer Segment Rule"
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
          <Input label="Rule Identifier Name" value={name} onChange={e => setName(e.target.value)} required />
          <Select
            label="Target Customer Segment"
            value={targetSegment}
            onChange={e => setTargetSegment(e.target.value as any)}
            options={[
              { label: 'VIP High Value', value: 'vip' },
              { label: 'Loyal Repeat', value: 'loyal' },
              { label: 'Regular Customer', value: 'regular' },
              { label: 'New Customer', value: 'new' },
              { label: 'At Risk', value: 'at_risk' },
            ]}
          />
          <Input label="Rule Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Input
            label="Minimum Spend Threshold ($)"
            type="number"
            value={minSpend}
            onChange={e => setMinSpend(Number(e.target.value))}
          />
        </form>
      </Modal>
    </div>
  );
};
