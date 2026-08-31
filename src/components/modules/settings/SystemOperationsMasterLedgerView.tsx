import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { systemOperationsMasterLedgerService, OperationsMasterRecord } from '../../../services/systemOperationsMasterLedgerService';
import { ShieldCheck, Activity, UserCheck } from 'lucide-react';

export const SystemOperationsMasterLedgerView: React.FC = () => {
  const records = useMemo(() => systemOperationsMasterLedgerService.getAll(), []);

  const columns = [
    {
      key: 'adminUserName',
      header: 'Staff Admin User',
      sortable: true,
      cell: (row: OperationsMasterRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.adminUserName}</span>,
    },
    {
      key: 'actionCategory',
      header: 'Operation Action',
      cell: (row: OperationsMasterRecord) => <Badge variant="primary" size="sm">{row.actionCategory}</Badge>,
    },
    {
      key: 'targetResource',
      header: 'Target Resource',
      cell: (row: OperationsMasterRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.targetResource}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: OperationsMasterRecord) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise System Administrative Operations Audit Trail Master Ledger"
        subtitle="Audit administrative staff operations, feature flag toggles, role overrides, and IP locations."
      />

      <Card title="Operations Master Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
