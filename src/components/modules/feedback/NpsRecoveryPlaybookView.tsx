import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { npsRecoveryPlaybookService, NpsPlaybookRule } from '../../../services/npsRecoveryPlaybookService';
import { MessageSquare, Sparkles, HeartHandshake } from 'lucide-react';

export const NpsRecoveryPlaybookView: React.FC = () => {
  const playbooks = useMemo(() => npsRecoveryPlaybookService.getAll(), []);

  const columns = [
    {
      key: 'npsRange',
      header: 'NPS Score Bucket',
      sortable: true,
      cell: (row: NpsPlaybookRule) => (
        <Badge variant={row.npsRange.includes('Detractor') ? 'danger' : row.npsRange.includes('Promoter') ? 'success' : 'warning'} size="sm">
          {row.npsRange}
        </Badge>
      ),
    },
    {
      key: 'playbookTitle',
      header: 'Automated Recovery Playbook Title',
      cell: (row: NpsPlaybookRule) => <span className="font-bold text-slate-900 dark:text-white">{row.playbookTitle}</span>,
    },
    {
      key: 'autoAction',
      header: 'Triggered Action',
      cell: (row: NpsPlaybookRule) => (
        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
          {row.autoAction.replace(/_/g, ' ').toUpperCase()}
        </span>
      ),
    },
    {
      key: 'incentivePoints',
      header: 'Bonus Incentive',
      align: 'right' as const,
      cell: (row: NpsPlaybookRule) => <span className="font-bold font-mono text-emerald-600">+{row.incentivePoints} PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Net Promoter Score (NPS) Detractor Recovery Playbooks & Workflow Automation"
        subtitle="Automate outreach workflows, apology gift cards for detractors, and referral invites for promoters."
      />

      <Card title="NPS Recovery Playbooks Table">
        <Table columns={columns} data={playbooks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
