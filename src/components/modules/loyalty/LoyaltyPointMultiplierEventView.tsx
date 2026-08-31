import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointMultiplierEventService, MultiplierEventItem } from '../../../services/loyaltyPointMultiplierEventService';
import { Zap, Award, Coins } from 'lucide-react';

export const LoyaltyPointMultiplierEventView: React.FC = () => {
  const events = useMemo(() => loyaltyPointMultiplierEventService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: MultiplierEventItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'promotionEventName',
      header: 'Multiplier Promotion Event',
      cell: (row: MultiplierEventItem) => <span className="font-bold text-indigo-600 dark:text-indigo-400">{row.promotionEventName}</span>,
    },
    {
      key: 'basePointsEarned',
      header: 'Base Points',
      align: 'center' as const,
      cell: (row: MultiplierEventItem) => <span className="font-mono text-slate-500">{row.basePointsEarned} pts</span>,
    },
    {
      key: 'multiplierFactor',
      header: 'Multiplier',
      align: 'center' as const,
      cell: (row: MultiplierEventItem) => <span className="font-bold font-mono text-emerald-600">{row.multiplierFactor}x</span>,
    },
    {
      key: 'finalBonusPointsAwarded',
      header: 'Final Bonus Points',
      align: 'right' as const,
      cell: (row: MultiplierEventItem) => <span className="font-bold font-mono text-emerald-600">+{row.finalBonusPointsAwarded} PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Real-Time Loyalty Multiplier Event Audit Log"
        subtitle="Audit point multiplier calculations (base points x multiplier factor = total bonus points)."
      />

      <Card title="Loyalty Multiplier Events Table">
        <Table columns={columns} data={events} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
