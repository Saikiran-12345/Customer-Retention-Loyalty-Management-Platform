import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securityAdminOperationsAuditService, AdminOpsAuditRecord } from '../../../services/securityAdminOperationsAuditService';
import { ShieldCheck, Activity, UserCheck } from 'lucide-react';

export const SecurityAdminOperationsAuditView: React.FC = () => {
  const records = useMemo(() => securityAdminOperationsAuditService.getAll(), []);

  const columns = [
    {
      key: 'adminUserName',
      header: 'Staff Admin User',
      sortable: true,
      cell: (row: AdminOpsAuditRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.adminUserName}</span>,
    },
    {
      key: 'actionCategory',
      header: 'Operation Action',
      cell: (row: AdminOpsAuditRecord) => <Badge variant="primary" size="sm">{row.actionCategory}</Badge>,
    },
    {
      key: 'targetResource',
      header: 'Target Resource',
      cell: (row: AdminOpsAuditRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.targetResource}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: AdminOpsAuditRecord) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Administrative Operations & System Security Audit Log"
        subtitle="Audit administrative staff operations, feature flag toggles, role overrides, and IP locations."
      />

      <Card title="Admin Operations Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
