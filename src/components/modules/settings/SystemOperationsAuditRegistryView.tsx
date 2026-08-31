import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { systemOperationsAuditRegistryService, OperationsAuditRecord } from '../../../services/systemOperationsAuditRegistryService';
import { ShieldCheck, Activity, UserCheck } from 'lucide-react';

export const SystemOperationsAuditRegistryView: React.FC = () => {
  const audits = useMemo(() => systemOperationsAuditRegistryService.getAll(), []);

  const columns = [
    {
      key: 'adminUserName',
      header: 'Staff Admin User',
      sortable: true,
      cell: (row: OperationsAuditRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.adminUserName}</span>,
    },
    {
      key: 'actionCategory',
      header: 'Operation Action Type',
      cell: (row: OperationsAuditRecord) => (
        <Badge variant="primary" size="sm">
          {row.actionCategory.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'targetResource',
      header: 'Target System Resource',
      cell: (row: OperationsAuditRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.targetResource}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: OperationsAuditRecord) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise System Administrative Operations & Security Action Audit Registry"
        subtitle="Audit administrative system actions (feature flag toggles, role updates, voucher generation) and staff IP locations."
      />

      <Card title="System Administrative Operations Audit Table">
        <Table columns={columns} data={audits} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
