import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { loyaltyTierBenefitRulesService } from '../../../services/loyaltyTierBenefitRulesService';
import { evaluateCustomerPerkEligibility, CustomerPerkStatus } from '../../../utils/tierPerkEligibilityEngine';

export const TierPerkEligibilityView: React.FC = () => {
  const customers = useMemo(() => customerService.getAll(), []);
  const perks = useMemo(() => loyaltyTierBenefitRulesService.getAll(), []);
  const activeCustomer = customers[0];

  const perkStatuses = useMemo(() => {
    return activeCustomer ? evaluateCustomerPerkEligibility(activeCustomer, perks) : [];
  }, [activeCustomer, perks]);

  const columns = [
    {
      key: 'perkTitle',
      header: 'Loyalty Benefit Perk',
      sortable: true,
      cell: (row: CustomerPerkStatus) => <span className="font-bold text-slate-900 dark:text-white">{row.perkTitle}</span>,
    },
    {
      key: 'requiredTier',
      header: 'Required Tier',
      cell: (row: CustomerPerkStatus) => <Badge variant="primary" size="sm">{row.requiredTier}</Badge>,
    },
    {
      key: 'isUnlocked',
      header: 'Unlock Status',
      cell: (row: CustomerPerkStatus) => (
        <Badge variant={row.isUnlocked ? 'success' : 'default'} size="sm">
          {row.isUnlocked ? 'UNLOCKED PERK' : 'LOCKED'}
        </Badge>
      ),
    },
    {
      key: 'spendRequiredToNextTier',
      header: 'Spend Needed to Unlock',
      align: 'right' as const,
      cell: (row: CustomerPerkStatus) => (
        <span className="font-mono text-xs text-slate-500">
          {row.isUnlocked ? '$0.00' : `$${row.spendRequiredToNextTier}`}
        </span>
      ),
    },
  ];

  if (!activeCustomer) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Perk Eligibility Matrix"
        subtitle={`Audit unlocked and locked tier perks for ${activeCustomer.firstName} ${activeCustomer.lastName} (${activeCustomer.loyaltyTier} Tier).`}
      />
      <Card title="Perk Eligibility Audit Table">
        <Table columns={columns} data={perkStatuses} keyExtractor={r => r.perkId} />
      </Card>
    </div>
  );
};
