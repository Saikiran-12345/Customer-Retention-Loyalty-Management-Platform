import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnScoreTrendService } from '../../../services/churnScoreTrendService';
import { ChurnTrendPoint } from '../../../utils/churnScoreTrendEngine';
import { ShieldAlert, TrendingDown, CheckCircle2 } from 'lucide-react';

export const ChurnScoreTrendView: React.FC = () => {
  const trends = useMemo(() => churnScoreTrendService.getTrends(), []);

  const columns = [
    {
      key: 'monthLabel',
      header: 'Month',
      sortable: true,
      cell: (row: ChurnTrendPoint) => <span className="font-bold text-slate-900 dark:text-white">{row.monthLabel}</span>,
    },
    {
      key: 'averageChurnRiskScore',
      header: 'Avg Churn Risk Index',
      align: 'center' as const,
      cell: (row: ChurnTrendPoint) => <span className="font-bold font-mono text-amber-600">{row.averageChurnRiskScore} / 100</span>,
    },
    {
      key: 'atRiskMemberCount',
      header: 'At-Risk Accounts',
      align: 'center' as const,
      cell: (row: ChurnTrendPoint) => <span className="font-mono text-rose-600 font-bold">{row.atRiskMemberCount}</span>,
    },
    {
      key: 'mitigatedMemberCount',
      header: 'Mitigated & Retained',
      align: 'right' as const,
      cell: (row: ChurnTrendPoint) => <span className="font-bold font-mono text-emerald-600">{row.mitigatedMemberCount}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Risk Index Longitudinal Trajectory & Mitigation Audit"
        subtitle="Track monthly churn risk scores, count of at-risk accounts, and retention playbook mitigation rates."
      />

      <Card title="Monthly Churn Risk Trend Table">
        <Table columns={columns} data={trends} keyExtractor={r => r.monthLabel} />
      </Card>
    </div>
  );
};
