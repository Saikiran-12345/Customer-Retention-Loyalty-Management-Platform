import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { customerAdvancedSegmentationService } from '../../../services/customerAdvancedSegmentationService';
import { AdvancedSegmentationMatchResult } from '../../../utils/advancedSegmentationEngine';
import { useNotifications, useModal } from '../../../hooks';
import { Filter, Plus, Users, Layers } from 'lucide-react';

export const CustomerAdvancedSegmentationView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const results = useMemo(() => customerAdvancedSegmentationService.evaluateAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleTitle, setRuleTitle] = useState('');
  const [minSpend, setMinSpend] = useState(500);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleTitle.trim()) return;

    customerAdvancedSegmentationService.createRule({
      ruleTitle: ruleTitle.trim(),
      minSpend: Number(minSpend),
      maxChurnRisk: 50,
      minPurchases: 2,
      requiredTierList: ['Gold', 'Platinum'],
    });

    addToast('success', 'Segment Saved', `Created advanced segmentation rule "${ruleTitle}".`);
    addModal.close();
    setRuleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleTitle',
      header: 'Boolean Segmentation Rule Title',
      sortable: true,
      cell: (row: AdvancedSegmentationMatchResult) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleTitle}</span>,
    },
    {
      key: 'matchedCount',
      header: 'Matched Member Accounts',
      align: 'center' as const,
      cell: (row: AdvancedSegmentationMatchResult) => <span className="font-bold font-mono text-indigo-600">{row.matchedCount} members</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Advanced Multi-Attribute Customer Segmentation Rule Builder"
        subtitle="Evaluate complex Boolean spend thresholds, churn risk scores, purchase frequencies, and loyalty tier filters."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Segmentation Rule
          </Button>
        }
      />

      <Card title="Segmentation Rules & Matched Member Count Table">
        <Table columns={columns} data={results} keyExtractor={r => r.ruleId} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Advanced Segmentation Rule"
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
          <Input label="Segmentation Rule Title" value={ruleTitle} onChange={e => setRuleTitle(e.target.value)} required />
          <Input
            label="Minimum Total Spend ($)"
            type="number"
            value={minSpend}
            onChange={e => setMinSpend(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
