import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportCallResolutionAuditService, CallResolutionAuditItem } from '../../../services/supportCallResolutionAuditService';
import { Headset, Award, Clock } from 'lucide-react';

export const SupportCallResolutionAuditView: React.FC = () => {
  const audits = useMemo(() => supportCallResolutionAuditService.getAll(), []);

  const columns = [
    {
      key: 'agentName',
      header: 'Support Agent Name',
      sortable: true,
      cell: (row: CallResolutionAuditItem) => <span className="font-bold text-slate-900 dark:text-white">{row.agentName}</span>,
    },
    {
      key: 'totalCallsHandledCount',
      header: 'Total Calls Handled',
      align: 'center' as const,
      cell: (row: CallResolutionAuditItem) => <span className="font-bold font-mono text-indigo-600">{row.totalCallsHandledCount}</span>,
    },
    {
      key: 'firstContactResolutionRatePct',
      header: 'First-Contact Resolution',
      align: 'center' as const,
      cell: (row: CallResolutionAuditItem) => <span className="font-bold font-mono text-emerald-600">{row.firstContactResolutionRatePct}%</span>,
    },
    {
      key: 'customerSatisfactionScoreAvg',
      header: 'Avg CSAT Score',
      align: 'center' as const,
      cell: (row: CallResolutionAuditItem) => <span className="font-bold font-mono text-amber-600">{row.customerSatisfactionScoreAvg} / 5.0</span>,
    },
    {
      key: 'qaReviewGrade',
      header: 'QA Audit Grade',
      align: 'right' as const,
      cell: (row: CallResolutionAuditItem) => (
        <Badge variant="success" size="sm">
          GRADE {row.qaReviewGrade}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Call Quality & First-Contact Resolution QA Audit Matrix"
        subtitle="Audit support agent call handling volume, first-contact resolution rates, and QA evaluation grades."
      />

      <Card title="Support Agent Call Audit Matrix Table">
        <Table columns={columns} data={audits} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
