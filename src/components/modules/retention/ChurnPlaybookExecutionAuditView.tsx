import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnPlaybookExecutionAuditService, PlaybookExecutionAuditRecord } from '../../../services/churnPlaybookExecutionAuditService';
import { ShieldCheck, Activity, Send } from 'lucide-react';

export const ChurnPlaybookExecutionAuditView: React.FC = () => {
  const records = useMemo(() => churnPlaybookExecutionAuditService.getAll(), []);

  const columns = [
    {
      key: 'playbookName',
      header: 'Retention Playbook Executed',
      sortable: true,
      cell: (row: PlaybookExecutionAuditRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.playbookName}</span>,
    },
    {
      key: 'targetedCustomerName',
      header: 'Target Account',
      cell: (row: PlaybookExecutionAuditRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.targetedCustomerName}</span>
          <span className="text-[11px] text-slate-400">{row.targetedCustomerCode}</span>
        </div>
      ),
    },
    {
      key: 'executionStatus',
      header: 'Playbook Execution Status',
      align: 'right' as const,
      cell: (row: PlaybookExecutionAuditRecord) => (
        <Badge variant={row.executionStatus === 'reengaged' ? 'success' : row.executionStatus === 'voucher_delivered' ? 'primary' : 'warning'} size="sm">
          {row.executionStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Mitigation Playbook Real-Time Execution Audit Trail"
        subtitle="Audit real-time execution logs for automated churn playbooks, voucher delivery statuses, and customer re-engagement."
      />

      <Card title="Playbook Execution Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
