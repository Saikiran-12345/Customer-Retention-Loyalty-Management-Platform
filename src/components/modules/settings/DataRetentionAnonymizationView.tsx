import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { dataRetentionAnonymizationService, DataRetentionPolicy } from '../../../services/dataRetentionAnonymizationService';
import { ShieldCheck, Lock, Trash2, Calendar } from 'lucide-react';

export const DataRetentionAnonymizationView: React.FC = () => {
  const policies = useMemo(() => dataRetentionAnonymizationService.getAll(), []);

  const columns = [
    {
      key: 'dataType',
      header: 'System Data Category',
      sortable: true,
      cell: (row: DataRetentionPolicy) => (
        <span className="font-bold text-slate-900 dark:text-white font-mono">
          {row.dataType.replace(/_/g, ' ').toUpperCase()}
        </span>
      ),
    },
    {
      key: 'retentionPeriodMonths',
      header: 'Retention Window',
      align: 'center' as const,
      cell: (row: DataRetentionPolicy) => <span className="font-bold font-mono text-indigo-600">{row.retentionPeriodMonths} months</span>,
    },
    {
      key: 'autoAnonymizePii',
      header: 'GDPR PII Obfuscation',
      align: 'center' as const,
      cell: (row: DataRetentionPolicy) => (
        <Badge variant="success" size="sm">
          AUTO-ANONYMIZE
        </Badge>
      ),
    },
    {
      key: 'totalRecordsAnonymized',
      header: 'Archived Records',
      align: 'right' as const,
      cell: (row: DataRetentionPolicy) => <span className="font-bold font-mono text-slate-600">{row.totalRecordsAnonymized}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="GDPR & CCPA Data Retention & Auto-Anonymization Policies"
        subtitle="Manage legal data retention windows, automated PII obfuscation rules, and archive purges."
      />

      <Card title="Data Retention Policies Table">
        <Table columns={columns} data={policies} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
