import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyTierMigrationAuditService, TierMigrationLedgerItem } from '../../../services/loyaltyTierMigrationAuditService';
import { formatCurrency } from '../../../utils/formatters';
import { Award, ArrowRight, ShieldCheck } from 'lucide-react';

export const LoyaltyTierMigrationAuditView: React.FC = () => {
  const migrations = useMemo(() => loyaltyTierMigrationAuditService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: TierMigrationLedgerItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'migrationType',
      header: 'Migration Event',
      cell: (row: TierMigrationLedgerItem) => (
        <Badge variant={row.migrationType === 'upgrade' ? 'success' : 'danger'} size="sm">
          {row.migrationType.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'tierTransition',
      header: 'Tier Shift',
      cell: (row: TierMigrationLedgerItem) => (
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-500">{row.fromTier}</span>
          <ArrowRight className="w-3 h-3 text-slate-400" />
          <span className="font-bold text-indigo-600">{row.toTier}</span>
        </div>
      ),
    },
    {
      key: 'qualifyingSpendUsd',
      header: 'Qualifying Spend',
      align: 'right' as const,
      cell: (row: TierMigrationLedgerItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.qualifyingSpendUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Migration & Level Up/Down History Audit Ledger"
        subtitle="Complete historical ledger auditing member tier progressions, qualifying spend benchmarks, and points earned."
      />

      <Card title="Tier Migration Ledger Table">
        <Table columns={columns} data={migrations} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
