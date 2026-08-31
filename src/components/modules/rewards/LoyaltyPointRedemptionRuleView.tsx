import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { loyaltyPointRedemptionRuleService, PointRedemptionRule } from '../../../services/loyaltyPointRedemptionRuleService';
import { useNotifications, useModal } from '../../../hooks';
import { Gift, Plus, Coins, DollarSign } from 'lucide-react';

export const LoyaltyPointRedemptionRuleView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => loyaltyPointRedemptionRuleService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleTitle, setRuleTitle] = useState('');
  const [pointsRequired, setPointsRequired] = useState(500);
  const [monetaryDiscountValue, setMonetaryDiscountValue] = useState(10);
  const [minSubtotalRequirement, setMinSubtotalRequirement] = useState(30);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleTitle.trim()) return;

    loyaltyPointRedemptionRuleService.createRule({
      ruleTitle: ruleTitle.trim(),
      pointsRequired: Number(pointsRequired),
      monetaryDiscountValue: Number(monetaryDiscountValue),
      conversionRatePerPoint: Number((monetaryDiscountValue / pointsRequired).toFixed(4)),
      minSubtotalRequirement: Number(minSubtotalRequirement),
      eligibleTierList: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
      isActive: true,
    });

    addToast('success', 'Redemption Rule Saved', `Saved point redemption rule "${ruleTitle}".`);
    addModal.close();
    setRuleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleTitle',
      header: 'Point Redemption Catalog Voucher',
      sortable: true,
      cell: (row: PointRedemptionRule) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.ruleTitle}</span>
          <span className="text-[11px] text-slate-400">Min Cart Subtotal: ${row.minSubtotalRequirement}</span>
        </div>
      ),
    },
    {
      key: 'pointsRequired',
      header: 'Points Cost',
      align: 'center' as const,
      cell: (row: PointRedemptionRule) => <span className="font-bold font-mono text-indigo-600">{row.pointsRequired} pts</span>,
    },
    {
      key: 'monetaryDiscountValue',
      header: 'Voucher Cash Value',
      align: 'center' as const,
      cell: (row: PointRedemptionRule) => <span className="font-bold font-mono text-emerald-600">${row.monetaryDiscountValue} CASH</span>,
    },
    {
      key: 'conversionRatePerPoint',
      header: 'Effective Yield Rate',
      align: 'right' as const,
      cell: (row: PointRedemptionRule) => <span className="font-mono text-slate-500">${row.conversionRatePerPoint} / pt</span>,
    },
    {
      key: 'totalRedemptionsProcessed',
      header: 'Total Processed',
      align: 'right' as const,
      cell: (row: PointRedemptionRule) => <span className="font-bold text-slate-900 dark:text-white">{row.totalRedemptionsProcessed}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Redemption Catalog Rules & Conversion Yields"
        subtitle="Manage point redemption tiers, monetary cash value vouchers, minimum subtotal requirements, and conversion rates."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Redemption Rule
          </Button>
        }
      />

      <Card title="Point Redemption Catalog Rules Audit Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Point Redemption Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Redemption Rule
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Rule Title Identifier" value={ruleTitle} onChange={e => setRuleTitle(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Points Required"
              type="number"
              value={pointsRequired}
              onChange={e => setPointsRequired(Number(e.target.value))}
              required
            />
            <Input
              label="Voucher Cash Value ($)"
              type="number"
              value={monetaryDiscountValue}
              onChange={e => setMonetaryDiscountValue(Number(e.target.value))}
              required
            />
          </div>
          <Input
            label="Minimum Subtotal Requirement ($)"
            type="number"
            value={minSubtotalRequirement}
            onChange={e => setMinSubtotalRequirement(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
