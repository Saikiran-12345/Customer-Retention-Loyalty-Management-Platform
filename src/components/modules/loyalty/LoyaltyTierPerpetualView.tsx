import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyTierPerpetualService, TierPerpetualLockItem } from '../../../services/loyaltyTierPerpetualService';
import { Lock, Award, ShieldCheck, Crown } from 'lucide-react';

export const LoyaltyTierPerpetualView: React.FC = () => {
  const locks = useMemo(() => loyaltyTierPerpetualService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'VIP Member Account',
      sortable: true,
      cell: (row: TierPerpetualLockItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'lockedTier',
      header: 'Perpetual Locked Tier',
      cell: (row: TierPerpetualLockItem) => (
        <Badge variant="warning" size="sm">
          👑 {row.lockedTier} TIER
        </Badge>
      ),
    },
    {
      key: 'lockReason',
      header: 'Grant Qualification Reason',
      cell: (row: TierPerpetualLockItem) => (
        <Badge variant="primary" size="sm">
          {row.lockReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'isPerpetual',
      header: 'Lock Status',
      align: 'right' as const,
      cell: (row: TierPerpetualLockItem) => (
        <Badge variant="success" size="sm">
          PERPETUAL LIFETIME LOCK
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Perpetual VIP Loyalty Tier Lock & Lifetime Qualification Matrix"
        subtitle="Manage permanent tier locks granted for lifetime spend milestones and executive courtesy overrides."
      />

      <Card title="Perpetual VIP Tier Locks Table">
        <Table columns={columns} data={locks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
