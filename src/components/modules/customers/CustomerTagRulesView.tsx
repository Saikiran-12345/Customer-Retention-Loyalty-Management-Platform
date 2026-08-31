import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerTagRulesService, TagAssignmentRule } from '../../../services/customerTagRulesService';
import { customerService } from '../../../services/customerService';
import { evaluateAutoTaggingRules } from '../../../utils/customerTagRuleEngine';
import { useNotifications, useModal } from '../../../hooks';
import { Tag, Plus, CheckCircle, Sparkles } from 'lucide-react';

export const CustomerTagRulesView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => customerTagRulesService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);
  const tagEvaluations = useMemo(() => evaluateAutoTaggingRules(customers, rules), [customers, rules]);

  const addModal = useModal();
  const [tagName, setTagName] = useState('');
  const [description, setDescription] = useState('');
  const [conditionType, setConditionType] = useState<TagAssignmentRule['conditionType']>('min_spend');
  const [conditionValue, setConditionValue] = useState('1500');

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    customerTagRulesService.createRule({
      tagName,
      description,
      conditionType,
      conditionValue: isNaN(Number(conditionValue)) ? conditionValue : Number(conditionValue),
      badgeColor: 'indigo',
      isActive: true,
    });

    addToast('success', 'Tag Rule Created', `Saved auto-tag rule for "${tagName}"`);
    addModal.close();
    setTagName('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'tagName',
      header: 'Tag Identifier',
      sortable: true,
      cell: (row: TagAssignmentRule) => (
        <div className="flex items-center gap-2">
          <Badge variant="primary" size="sm">
            {row.tagName}
          </Badge>
        </div>
      ),
    },
    {
      key: 'description',
      header: 'Rule Condition Description',
      cell: (row: TagAssignmentRule) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.description}</span>,
    },
    {
      key: 'matches',
      header: 'Auto-Tagged Members',
      cell: (row: TagAssignmentRule) => {
        const ev = tagEvaluations.find(e => e.ruleId === row.id);
        return <span className="font-bold text-indigo-600 font-mono">{ev ? ev.applicableCustomerIds.length : 0} members</span>;
      },
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: TagAssignmentRule) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Automated Customer Tag Assignment Rules"
        subtitle="Configure criteria rules to automatically tag customer accounts based on spend, order frequency, and CSAT scores."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Auto-Tag Rule
          </Button>
        }
      />

      <Card title="Active Auto-Tagging Criteria Rules">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Auto-Tagging Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Tag Rule
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Tag Name" value={tagName} onChange={e => setTagName(e.target.value)} required />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Select
            label="Condition Metric"
            value={conditionType}
            onChange={e => setConditionType(e.target.value as any)}
            options={[
              { label: 'Minimum Lifetime Spend ($)', value: 'min_spend' },
              { label: 'Minimum Order Count', value: 'min_orders' },
              { label: 'Minimum Churn Risk Score', value: 'churn_risk' },
              { label: 'Maximum CSAT Feedback Rating', value: 'csat_rating' },
            ]}
          />
          <Input label="Threshold Condition Value" value={conditionValue} onChange={e => setConditionValue(e.target.value)} required />
        </form>
      </Modal>
    </div>
  );
};
