import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securityAdminAuditTrailRegistryService, AdminAuditTrailRecord } from '../../../services/securityAdminAuditTrailRegistryService';
import { ShieldCheck, Activity, UserCheck } from 'lucide-react';

export const SecurityAdminAuditTrailRegistryView: React.FC = () => {
  const records = useMemo(() => securityAdminAuditTrailRegistryService.getAll(), []);

  const columns = [
    {
      key: 'adminUserName',
      header: 'Staff Admin User',
      sortable: true,
      cell: (row: AdminAuditTrailRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.adminUserName}</span>,
    },
    {
      key: 'actionCategory',
      header: 'Audit Action Category',
      cell: (row: AdminAuditTrailRecord) => <Badge variant="primary" size="sm">{row.actionCategory}</Badge>,
    },
    {
      key: 'targetResource',
      header: 'Target System Resource',
      cell: (row: AdminAuditTrailRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.targetResource}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Location',
      align: 'right' as const,
      cell: (row: AdminAuditTrailRecord) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Security Administrative Action Audit Trail Registry"
        subtitle="Audit administrative staff operations, security token generation, voucher batch creation, and IP locations."
      />

      <Card title="Admin Action Audit Trail Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
