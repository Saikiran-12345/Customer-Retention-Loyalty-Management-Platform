import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { dynamicPriceDiscountService, DynamicDiscountRule } from '../../../services/dynamicPriceDiscountService';
import { useNotifications, useModal } from '../../../hooks';
import { Tag, Plus, ShoppingBag, Gift } from 'lucide-react';

export const DynamicPriceDiscountView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => dynamicPriceDiscountService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleName, setRuleName] = useState('');
  const [minCartSubtotalUsd, setMinCartSubtotalUsd] = useState(150);
  const [discountPercentage, setDiscountPercentage] = useState(15);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleName.trim()) return;

    dynamicPriceDiscountService.createRule({
      ruleName: ruleName.trim(),
      minCartSubtotalUsd: Number(minCartSubtotalUsd),
      discountPercentage: Number(discountPercentage),
      bonusGiftThreshold: false,
      isActive: true,
    });

    addToast('success', 'Discount Rule Saved', `Saved dynamic cart discount rule "${ruleName}".`);
    addModal.close();
    setRuleName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleName',
      header: 'Dynamic Cart Discount Rule',
      sortable: true,
      cell: (row: DynamicDiscountRule) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleName}</span>,
    },
    {
      key: 'minCartSubtotalUsd',
      header: 'Min Cart Subtotal',
      align: 'center' as const,
      cell: (row: DynamicDiscountRule) => <span className="font-bold font-mono text-indigo-600">${row.minCartSubtotalUsd}</span>,
    },
    {
      key: 'discountPercentage',
      header: 'Discount %',
      align: 'center' as const,
      cell: (row: DynamicDiscountRule) => <span className="font-bold font-mono text-emerald-600">{row.discountPercentage}% OFF</span>,
    },
    {
      key: 'bonusGiftThreshold',
      header: 'Free Bonus Gift',
      align: 'right' as const,
      cell: (row: DynamicDiscountRule) => (
        <Badge variant={row.bonusGiftThreshold ? 'success' : 'default'} size="sm">
          {row.bonusGiftThreshold ? 'INCLUDED' : 'NONE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dynamic Cart Volume Discount Rules & Free Gift Thresholds"
        subtitle="Manage tiered cart subtotal discounts, volume purchase incentives, and automatic bonus gift thresholds."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Volume Rule
          </Button>
        }
      />

      <Card title="Dynamic Cart Discount Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Volume Discount Rule"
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
          <Input label="Discount Rule Name" value={ruleName} onChange={e => setRuleName(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Minimum Cart Subtotal ($)"
              type="number"
              value={minCartSubtotalUsd}
              onChange={e => setMinCartSubtotalUsd(Number(e.target.value))}
              required
            />
            <Input
              label="Discount Percentage (%)"
              type="number"
              value={discountPercentage}
              onChange={e => setDiscountPercentage(Number(e.target.value))}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
