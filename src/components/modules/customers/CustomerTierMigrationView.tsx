import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerTierHistoryService, TierMigrationLog } from '../../../services/customerTierHistoryService';
import { formatDate } from '../../../utils/formatters';
import { Award, ArrowRight, ShieldCheck } from 'lucide-react';

export const CustomerTierMigrationView: React.FC = () => {
  const migrations = useMemo(() => customerTierHistoryService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Name',
      sortable: true,
      cell: (row: TierMigrationLog) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'migration',
      header: 'Tier Transition',
      cell: (row: TierMigrationLog) => (
        <div className="flex items-center gap-2 text-xs">
          <Badge variant="default" size="sm">{row.previousTier}</Badge>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          <Badge variant="primary" size="sm">{row.newTier}</Badge>
        </div>
      ),
    },
    {
      key: 'reason',
      header: 'Audit Reason',
      cell: (row: TierMigrationLog) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.reason}</span>,
    },
    {
      key: 'migratedAt',
      header: 'Migration Date',
      align: 'right' as const,
      cell: (row: TierMigrationLog) => <span className="text-xs text-slate-400">{formatDate(row.migratedAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Tier Migration & Upgrade Audit History"
        subtitle="Audit log tracking automated and manual customer loyalty tier progression history."
      />
      <Card title="Tier Migration Log Table">
        <Table columns={columns} data={migrations} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
