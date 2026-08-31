import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { referralRewardRuleService, ReferralRewardRule } from '../../../services/referralRewardRuleService';
import { useNotifications, useModal } from '../../../hooks';
import { Share2, Plus, Check } from 'lucide-react';

export const ReferralRewardRulesView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => referralRewardRuleService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ruleName, setRuleName] = useState('');
  const [referrerPointsBonus, setReferrerPointsBonus] = useState(500);
  const [refereeDiscountAmount, setRefereeDiscountAmount] = useState(10);
  const [minPurchaseRequired, setMinPurchaseRequired] = useState(25);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleName.trim()) return;

    referralRewardRuleService.createRule({
      ruleName: ruleName.trim(),
      referrerPointsBonus: Number(referrerPointsBonus),
      refereeDiscountAmount: Number(refereeDiscountAmount),
      minPurchaseRequired: Number(minPurchaseRequired),
      isActive: true,
    });

    addToast('success', 'Referral Rule Created', `Saved referral incentive rule "${ruleName}".`);
    addModal.close();
    setRuleName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ruleName',
      header: 'Referral Incentive Rule Name',
      sortable: true,
      cell: (row: ReferralRewardRule) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleName}</span>,
    },
    {
      key: 'referrerPointsBonus',
      header: 'Referrer Bonus',
      cell: (row: ReferralRewardRule) => <span className="font-bold font-mono text-indigo-600">+{row.referrerPointsBonus} Pts</span>,
    },
    {
      key: 'refereeDiscountAmount',
      header: 'Friend Discount',
      cell: (row: ReferralRewardRule) => <span className="font-bold font-mono text-emerald-600">${row.refereeDiscountAmount} Off</span>,
    },
    {
      key: 'minPurchaseRequired',
      header: 'Min Subtotal',
      align: 'right' as const,
      cell: (row: ReferralRewardRule) => <span className="font-mono text-slate-500">${row.minPurchaseRequired}</span>,
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: ReferralRewardRule) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referral Program Incentive Rules Configurator"
        subtitle="Define double-sided referral incentives: points granted to the existing advocate and discount vouchers for new friends."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Referral Incentive
          </Button>
        }
      />

      <Card title="Active Referral Program Incentives Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Referral Program Rule"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Incentive
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Rule Identifier Name" value={ruleName} onChange={e => setRuleName(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Referrer Points Bonus"
              type="number"
              value={referrerPointsBonus}
              onChange={e => setReferrerPointsBonus(Number(e.target.value))}
              required
            />
            <Input
              label="Friend Discount Amount ($)"
              type="number"
              value={refereeDiscountAmount}
              onChange={e => setRefereeDiscountAmount(Number(e.target.value))}
              required
            />
          </div>
          <Input
            label="Minimum Purchase Subtotal Threshold ($)"
            type="number"
            value={minPurchaseRequired}
            onChange={e => setMinPurchaseRequired(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
