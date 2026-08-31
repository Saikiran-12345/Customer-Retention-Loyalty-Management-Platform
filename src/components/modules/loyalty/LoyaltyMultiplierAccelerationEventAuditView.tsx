import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyMultiplierAccelerationEventAuditService, MultiplierFlashAuditItem } from '../../../services/loyaltyMultiplierAccelerationEventAuditService';
import { Zap, ShieldCheck, Coins } from 'lucide-react';

export const LoyaltyMultiplierAccelerationEventAuditView: React.FC = () => {
  const audits = useMemo(() => loyaltyMultiplierAccelerationEventAuditService.getAll(), []);

  const columns = [
    {
      key: 'flashEventTitle',
      header: 'Points Multiplier Flash Campaign',
      sortable: true,
      cell: (row: MultiplierFlashAuditItem) => <span className="font-bold text-slate-900 dark:text-white">{row.flashEventTitle}</span>,
    },
    {
      key: 'multiplierRate',
      header: 'Multiplier Rate',
      align: 'center' as const,
      cell: (row: MultiplierFlashAuditItem) => <span className="font-bold font-mono text-emerald-600">{row.multiplierRate}x PTS</span>,
    },
    {
      key: 'participatingMembersCount',
      header: 'Participating Members',
      align: 'center' as const,
      cell: (row: MultiplierFlashAuditItem) => <span className="font-bold font-mono text-indigo-600">{row.participatingMembersCount}</span>,
    },
    {
      key: 'totalPointsAwarded',
      header: 'Total Points Awarded',
      align: 'right' as const,
      cell: (row: MultiplierFlashAuditItem) => <span className="font-bold font-mono text-emerald-600">+{row.totalPointsAwarded.toLocaleString()} PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Multiplier Acceleration Flash Event Audit Matrix"
        subtitle="Audit point multiplier calculations, flash promo campaigns, and total bonus points issued."
      />

      <Card title="Flash Event Audit Table">
        <Table columns={columns} data={audits} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
