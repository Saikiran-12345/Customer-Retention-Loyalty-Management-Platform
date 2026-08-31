import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsExpiryRiskProtectionService, PointsRiskProtectionRecord } from '../../../services/loyaltyPointsExpiryRiskProtectionService';
import { ShieldCheck, Coins, Clock } from 'lucide-react';

export const LoyaltyPointsExpiryRiskProtectionView: React.FC = () => {
  const records = useMemo(() => loyaltyPointsExpiryRiskProtectionService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Member Account',
      sortable: true,
      cell: (row: PointsRiskProtectionRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'expiringPointsBalance',
      header: 'Expiring Points',
      align: 'center' as const,
      cell: (row: PointsRiskProtectionRecord) => <span className="font-bold font-mono text-rose-600">{row.expiringPointsBalance} PTS</span>,
    },
    {
      key: 'daysToExpiration',
      header: 'Days to Expiration',
      align: 'center' as const,
      cell: (row: PointsRiskProtectionRecord) => <span className="font-bold font-mono text-indigo-600">{row.daysToExpiration} days</span>,
    },
    {
      key: 'protectionGraceStatus',
      header: 'Protection Status',
      align: 'right' as const,
      cell: (row: PointsRiskProtectionRecord) => (
        <Badge variant="success" size="sm">
          {row.protectionGraceStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Loyalty Points Expiration Risk Protection & Grace Extension Center"
        subtitle="Manage point expiration grace extensions triggered by recent purchases or active orders."
      />

      <Card title="Points Protection Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
