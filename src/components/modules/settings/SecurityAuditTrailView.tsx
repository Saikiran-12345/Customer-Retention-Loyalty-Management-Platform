import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securityAuditTrailService, SecurityAuditRecord } from '../../../services/securityAuditTrailService';
import { formatRelativeTime } from '../../../utils/formatters';
import { ShieldCheck, Lock, Activity } from 'lucide-react';

export const SecurityAuditTrailView: React.FC = () => {
  const logs = useMemo(() => securityAuditTrailService.getAll(), []);

  const columns = [
    {
      key: 'action',
      header: 'Security Event Action',
      sortable: true,
      cell: (row: SecurityAuditRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.action}</span>
          <span className="text-[11px] text-slate-400">{row.details}</span>
        </div>
      ),
    },
    {
      key: 'actorName',
      header: 'User Account',
      cell: (row: SecurityAuditRecord) => (
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200 block">{row.actorName}</span>
          <span className="text-[10px] text-slate-400">{row.actorEmail}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Audit Status',
      cell: (row: SecurityAuditRecord) => (
        <Badge variant={row.status === 'SUCCESS' ? 'success' : row.status === 'DENIED' ? 'danger' : 'warning'} size="sm">
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: SecurityAuditRecord) => <span className="font-mono text-xs text-slate-500">{row.ipAddress}</span>,
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      align: 'right' as const,
      cell: (row: SecurityAuditRecord) => <span className="text-xs text-slate-400">{formatRelativeTime(row.timestamp)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Security & Session Audit Logs"
        subtitle="Real-time compliance trail of administrator logins, data exports, role modifications, and IP activity."
      />
      <Card title="Security Compliance Audit Log Table">
        <Table columns={columns} data={logs} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
