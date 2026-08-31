import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsExpiryRiskProtectionRegistryService, PointsProtectionRegistryRecord } from '../../../services/loyaltyPointsExpiryRiskProtectionRegistryService';
import { ShieldCheck, Coins, Clock } from 'lucide-react';

export const LoyaltyPointsExpiryRiskProtectionRegistryView: React.FC = () => {
  const records = useMemo(() => loyaltyPointsExpiryRiskProtectionRegistryService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: PointsProtectionRegistryRecord) => (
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
      cell: (row: PointsProtectionRegistryRecord) => <span className="font-bold font-mono text-rose-600">{row.expiringPointsBalance} PTS</span>,
    },
    {
      key: 'expirationDaysRemaining',
      header: 'Days to Expiration',
      align: 'center' as const,
      cell: (row: PointsProtectionRegistryRecord) => <span className="font-bold font-mono text-indigo-600">{row.expirationDaysRemaining} days</span>,
    },
    {
      key: 'shieldStatus',
      header: 'Shield Status',
      align: 'right' as const,
      cell: (row: PointsProtectionRegistryRecord) => (
        <Badge variant="success" size="sm">
          {row.shieldStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Points Expiration Protection Shield Registry"
        subtitle="Manage automated point expiry grace extensions triggered by store purchases or VIP status."
      />

      <Card title="Points Protection Registry Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
