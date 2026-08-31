import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyMultiplierExpiryWarningService, MultiplierExpiryWarningItem } from '../../../services/loyaltyMultiplierExpiryWarningService';
import { Clock, Zap, AlertTriangle } from 'lucide-react';

export const LoyaltyMultiplierExpiryWarningView: React.FC = () => {
  const warnings = useMemo(() => loyaltyMultiplierExpiryWarningService.getAll(), []);

  const columns = [
    {
      key: 'promotionTitle',
      header: 'Points Multiplier Promotion',
      sortable: true,
      cell: (row: MultiplierExpiryWarningItem) => <span className="font-bold text-slate-900 dark:text-white">{row.promotionTitle}</span>,
    },
    {
      key: 'multiplierFactor',
      header: 'Points Multiplier',
      align: 'center' as const,
      cell: (row: MultiplierExpiryWarningItem) => <span className="font-bold font-mono text-emerald-600">{row.multiplierFactor}x PTS</span>,
    },
    {
      key: 'hoursRemainingToExpiry',
      header: 'Hours Remaining to Expiry',
      align: 'center' as const,
      cell: (row: MultiplierExpiryWarningItem) => <span className="font-bold font-mono text-rose-600">{row.hoursRemainingToExpiry} hrs left</span>,
    },
    {
      key: 'affectedMembersCount',
      header: 'Targeted Members',
      align: 'center' as const,
      cell: (row: MultiplierExpiryWarningItem) => <span className="font-mono text-indigo-600 font-bold">{row.affectedMembersCount}</span>,
    },
    {
      key: 'warningDispatched',
      header: 'Warning SMS Dispatch',
      align: 'right' as const,
      cell: (row: MultiplierExpiryWarningItem) => (
        <Badge variant="success" size="sm">
          DISPATCHED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Multiplier Expiration Countdown & Early Warning Push Matrix"
        subtitle="Trigger automated countdown SMS push warnings before double/triple points promo events expire."
      />

      <Card title="Multiplier Expiry Warnings Table">
        <Table columns={columns} data={warnings} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
