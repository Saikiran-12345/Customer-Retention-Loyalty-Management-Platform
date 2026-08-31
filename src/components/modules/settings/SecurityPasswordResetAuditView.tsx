import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securityPasswordResetAuditService, PasswordResetAuditRecord } from '../../../services/securityPasswordResetAuditService';
import { ShieldCheck, Key, Lock } from 'lucide-react';

export const SecurityPasswordResetAuditView: React.FC = () => {
  const records = useMemo(() => securityPasswordResetAuditService.getAll(), []);

  const columns = [
    {
      key: 'userAccountEmail',
      header: 'Account Email Address',
      sortable: true,
      cell: (row: PasswordResetAuditRecord) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.userAccountEmail}</span>,
    },
    {
      key: 'resetRequestType',
      header: 'Reset Trigger Type',
      cell: (row: PasswordResetAuditRecord) => (
        <Badge variant="primary" size="sm">
          {row.resetRequestType.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'requestedIpAddress',
      header: 'IP Location',
      align: 'center' as const,
      cell: (row: PasswordResetAuditRecord) => <span className="font-mono text-xs text-slate-400">{row.requestedIpAddress}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right' as const,
      cell: (row: PasswordResetAuditRecord) => (
        <Badge variant="success" size="sm">
          COMPLETED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff & Customer Password Reset Security Audit Trail"
        subtitle="Audit self-service password reset requests, admin forced resets, IP addresses, and verification statuses."
      />

      <Card title="Password Reset Security Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
