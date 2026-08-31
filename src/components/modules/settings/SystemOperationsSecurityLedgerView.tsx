import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { systemOperationsSecurityLedgerService, AdminOpsSecurityRecord } from '../../../services/systemOperationsSecurityLedgerService';
import { ShieldCheck, Activity, UserCheck } from 'lucide-react';

export const SystemOperationsSecurityLedgerView: React.FC = () => {
  const records = useMemo(() => systemOperationsSecurityLedgerService.getAll(), []);

  const columns = [
    {
      key: 'adminUserName',
      header: 'Staff Admin User',
      sortable: true,
      cell: (row: AdminOpsSecurityRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.adminUserName}</span>,
    },
    {
      key: 'actionCategory',
      header: 'Operation Action',
      cell: (row: AdminOpsSecurityRecord) => <Badge variant="primary" size="sm">{row.actionCategory}</Badge>,
    },
    {
      key: 'targetResource',
      header: 'Target Resource',
      cell: (row: AdminOpsSecurityRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.targetResource}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: AdminOpsSecurityRecord) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise System Operations & Administrative Action Audit Security Ledger"
        subtitle="Audit administrative staff operations, feature flag toggles, role overrides, and IP locations."
      />

      <Card title="Admin Operations Security Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
