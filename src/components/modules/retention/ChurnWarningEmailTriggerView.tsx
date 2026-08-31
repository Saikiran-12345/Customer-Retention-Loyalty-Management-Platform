import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnWarningEmailTriggerService, ChurnWarningRule } from '../../../services/churnWarningEmailTriggerService';
import { Mail, ShieldAlert, Clock, Send } from 'lucide-react';

export const ChurnWarningEmailTriggerView: React.FC = () => {
  const rules = useMemo(() => churnWarningEmailTriggerService.getAll(), []);

  const columns = [
    {
      key: 'ruleTitle',
      header: 'Churn Early Warning Trigger Rule',
      sortable: true,
      cell: (row: ChurnWarningRule) => <span className="font-bold text-slate-900 dark:text-white">{row.ruleTitle}</span>,
    },
    {
      key: 'inactivityDaysTrigger',
      header: 'Inactivity Days Trigger',
      align: 'center' as const,
      cell: (row: ChurnWarningRule) => <span className="font-bold font-mono text-indigo-600">{row.inactivityDaysTrigger} days inactive</span>,
    },
    {
      key: 'emailSequenceTemplate',
      header: 'Email Template',
      cell: (row: ChurnWarningRule) => <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{row.emailSequenceTemplate}</span>,
    },
    {
      key: 'includedIncentiveVoucher',
      header: 'Voucher Incentive',
      cell: (row: ChurnWarningRule) => <Badge variant="primary" size="sm">{row.includedIncentiveVoucher}</Badge>,
    },
    {
      key: 'dispatchedEmailsCount',
      header: 'Dispatched Count',
      align: 'right' as const,
      cell: (row: ChurnWarningRule) => <span className="font-bold font-mono text-emerald-600">{row.dispatchedEmailsCount} emails</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Early Warning Automated Email Trigger Rules"
        subtitle="Manage automated email drip sequences triggered when customer inactivity reaches 45, 60, or 90 days."
      />

      <Card title="Churn Warning Email Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
