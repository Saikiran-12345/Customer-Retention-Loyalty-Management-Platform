import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsProtectionShieldService, PointsProtectionShieldItem } from '../../../services/loyaltyPointsProtectionShieldService';
import { ShieldCheck, Coins, Clock } from 'lucide-react';

export const LoyaltyPointsProtectionShieldView: React.FC = () => {
  const shields = useMemo(() => loyaltyPointsProtectionShieldService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: PointsProtectionShieldItem) => (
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
      cell: (row: PointsProtectionShieldItem) => <span className="font-bold font-mono text-rose-600">{row.expiringPointsBalance} PTS</span>,
    },
    {
      key: 'expirationDaysRemaining',
      header: 'Days to Expiration',
      align: 'center' as const,
      cell: (row: PointsProtectionShieldItem) => <span className="font-bold font-mono text-indigo-600">{row.expirationDaysRemaining} days</span>,
    },
    {
      key: 'shieldStatus',
      header: 'Shield Protection Status',
      align: 'right' as const,
      cell: (row: PointsProtectionShieldItem) => (
        <Badge variant="success" size="sm">
          {row.shieldStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Points Expiration Protection Shield Matrix"
        subtitle="Manage automated point expiry grace extensions triggered by recent store purchases or VIP status."
      />

      <Card title="Points Expiration Protection Table">
        <Table columns={columns} data={shields} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
