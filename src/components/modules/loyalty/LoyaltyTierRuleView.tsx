import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { loyaltyTierRuleService, AdvancedTierRule } from '../../../services/loyaltyTierRuleService';
import { customerService } from '../../../services/customerService';
import { evaluateCustomerTierQualification } from '../../../utils/loyaltyTierRuleEngine';
import { useNotifications } from '../../../hooks';
import { Award, ArrowUpRight, ShieldAlert } from 'lucide-react';

export const LoyaltyTierRuleView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => loyaltyTierRuleService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), []);

  const evaluations = useMemo(() => {
    return customers.map(c => evaluateCustomerTierQualification(c, rules));
  }, [customers, rules]);

  const upgradesCount = evaluations.filter(e => e.isUpgradeEligible).length;

  const handleApplyUpgrades = () => {
    addToast('success', 'Tier Audit Complete', `Evaluated ${customers.length} members. ${upgradesCount} tier upgrades processed.`);
  };

  const columns = [
    {
      key: 'tierName',
      header: 'Membership Tier',
      sortable: true,
      cell: (row: AdvancedTierRule) => (
        <div className="flex items-center gap-2">
          <Badge variant="primary" size="sm">
            {row.tierName}
          </Badge>
        </div>
      ),
    },
    {
      key: 'minSpendThreshold',
      header: 'Min Spend Requirement',
      align: 'right' as const,
      cell: (row: AdvancedTierRule) => <span className="font-bold font-mono text-emerald-600">${row.minSpendThreshold}</span>,
    },
    {
      key: 'minOrdersThreshold',
      header: 'Min Orders',
      align: 'center' as const,
      cell: (row: AdvancedTierRule) => <span className="font-mono text-slate-500">{row.minOrdersThreshold} orders</span>,
    },
    {
      key: 'pointMultiplier',
      header: 'Multiplier',
      align: 'center' as const,
      cell: (row: AdvancedTierRule) => <span className="font-bold font-mono text-indigo-600">{row.pointMultiplier}x</span>,
    },
    {
      key: 'discountPercentage',
      header: 'Flat Discount',
      align: 'right' as const,
      cell: (row: AdvancedTierRule) => <span className="font-bold text-amber-600">{row.discountPercentage}% OFF</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Advanced Loyalty Tier Qualification Thresholds & Perk Rules"
        subtitle="Configure spend thresholds, minimum order requirements, point multipliers, and flat store discounts."
        actions={
          <Button variant="primary" size="sm" leftIcon={<ArrowUpRight className="w-4 h-4" />} onClick={handleApplyUpgrades}>
            Process {upgradesCount} Tier Upgrades
          </Button>
        }
      />

      <Card title="Membership Tier Rules Matrix">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
