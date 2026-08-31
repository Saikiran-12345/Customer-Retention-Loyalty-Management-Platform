import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyMultiplierAccelerationService, MultiplierAccelerationItem } from '../../../services/loyaltyMultiplierAccelerationService';
import { Zap, Coins, Award } from 'lucide-react';

export const LoyaltyMultiplierAccelerationView: React.FC = () => {
  const accelerations = useMemo(() => loyaltyMultiplierAccelerationService.getAll(), []);

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Accelerator Campaign Title',
      sortable: true,
      cell: (row: MultiplierAccelerationItem) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'acceleratorFactor',
      header: 'Points Accelerator Factor',
      align: 'center' as const,
      cell: (row: MultiplierAccelerationItem) => <span className="font-bold font-mono text-emerald-600">{row.acceleratorFactor}x PTS</span>,
    },
    {
      key: 'participatingMembersCount',
      header: 'Participating Members',
      align: 'center' as const,
      cell: (row: MultiplierAccelerationItem) => <span className="font-bold font-mono text-indigo-600">{row.participatingMembersCount}</span>,
    },
    {
      key: 'pointsDistributedCount',
      header: 'Bonus Points Issued',
      align: 'right' as const,
      cell: (row: MultiplierAccelerationItem) => <span className="font-bold font-mono text-emerald-600">+{row.pointsDistributedCount.toLocaleString()} PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Multiplier Flash Acceleration Campaign Center"
        subtitle="Track special flash sale point acceleration campaigns, total bonus points issued, and member engagement."
      />

      <Card title="Multiplier Accelerations Table">
        <Table columns={columns} data={accelerations} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
