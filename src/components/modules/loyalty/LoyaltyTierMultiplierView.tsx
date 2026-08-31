import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { loyaltyTierMultiplierRuleService, TierMultiplierRule } from '../../../services/loyaltyTierMultiplierRuleService';
import { useNotifications } from '../../../hooks';
import { Percent, Award, Sparkles } from 'lucide-react';

export const LoyaltyTierMultiplierView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => loyaltyTierMultiplierRuleService.getAll(), [refreshTrigger]);

  const handleBoostMultiplier = (tierName: string, currentMult: number) => {
    const newMult = currentMult + 0.25;
    loyaltyTierMultiplierRuleService.updateMultiplier(tierName, newMult);
    addToast('success', 'Multiplier Boosted', `Updated ${tierName} Tier point multiplier to ${newMult}x.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'tierName',
      header: 'Loyalty Membership Tier',
      sortable: true,
      cell: (row: TierMultiplierRule) => <span className="font-bold text-slate-900 dark:text-white">{row.tierName} Tier</span>,
    },
    {
      key: 'basePointsPerDollar',
      header: 'Base Earning Rate',
      align: 'center' as const,
      cell: (row: TierMultiplierRule) => <span className="font-mono text-slate-500">{row.basePointsPerDollar} pt / $1</span>,
    },
    {
      key: 'tierMultiplier',
      header: 'Tier Points Multiplier',
      align: 'center' as const,
      cell: (row: TierMultiplierRule) => <span className="font-bold font-mono text-indigo-600 text-sm">{row.tierMultiplier}x</span>,
    },
    {
      key: 'effectiveMultiplier',
      header: 'Effective Points Rate',
      align: 'right' as const,
      cell: (row: TierMultiplierRule) => (
        <span className="font-extrabold font-mono text-emerald-600">
          {row.effectiveMultiplier} pts / $1
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: TierMultiplierRule) => (
        <Button variant="outline" size="sm" onClick={() => handleBoostMultiplier(row.tierName, row.tierMultiplier)}>
          +0.25x Boost
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Point Earning Multiplier Rules"
        subtitle="Manage point earning multipliers (e.g. Bronze 1.0x, Silver 1.25x, Gold 1.5x, Platinum 2.0x, Diamond 2.5x)."
      />
      <Card title="Loyalty Tier Multipliers Audit Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
