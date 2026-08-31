import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointMultiplierRuleLedgerService, TierMultiplierConfig } from '../../../services/loyaltyPointMultiplierRuleLedgerService';
import { Award, Zap, Coins } from 'lucide-react';

export const LoyaltyPointMultiplierRuleLedgerView: React.FC = () => {
  const configs = useMemo(() => loyaltyPointMultiplierRuleLedgerService.getAll(), []);

  const columns = [
    {
      key: 'tierName',
      header: 'Loyalty Membership Tier',
      sortable: true,
      cell: (row: TierMultiplierConfig) => <Badge variant="primary" size="sm">{row.tierName} TIER</Badge>,
    },
    {
      key: 'baseMultiplierRate',
      header: 'Base Earning Multiplier',
      align: 'center' as const,
      cell: (row: TierMultiplierConfig) => <span className="font-bold font-mono text-indigo-600">{row.baseMultiplierRate}x PTS</span>,
    },
    {
      key: 'weekendBonusMultiplier',
      header: 'Weekend Flash Multiplier',
      align: 'center' as const,
      cell: (row: TierMultiplierConfig) => <span className="font-mono text-emerald-600">+{row.weekendBonusMultiplier}x</span>,
    },
    {
      key: 'birthdayBonusMultiplier',
      header: 'Birthday Special Multiplier',
      align: 'right' as const,
      cell: (row: TierMultiplierConfig) => <span className="font-bold font-mono text-amber-600">{row.birthdayBonusMultiplier}x PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Membership Tier Point Multiplier Configurator & Earning Matrix"
        subtitle="Configure base point multipliers, weekend promo boosts, and birthday bonus rates by tier."
      />

      <Card title="Tier Multiplier Rules Table">
        <Table columns={columns} data={configs} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
