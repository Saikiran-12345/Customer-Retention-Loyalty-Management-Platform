import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { cohortRetentionService } from '../../../services/cohortRetentionService';
import { CohortMonthRow } from '../../../utils/cohortRetentionEngine';
import { formatCurrency } from '../../../utils/formatters';
import { Grid, Users, Calendar } from 'lucide-react';

export const CohortRetentionView: React.FC = () => {
  const cohorts = useMemo(() => cohortRetentionService.getCohortMatrix(), []);

  const columns = [
    {
      key: 'cohortMonth',
      header: 'Signup Cohort',
      sortable: true,
      cell: (row: CohortMonthRow) => <span className="font-bold text-slate-900 dark:text-white">{row.cohortMonth}</span>,
    },
    {
      key: 'newCustomersCount',
      header: 'New Accounts',
      align: 'center' as const,
      cell: (row: CohortMonthRow) => <span className="font-bold font-mono text-indigo-600">{row.newCustomersCount}</span>,
    },
    {
      key: 'month0RetentionPct',
      header: 'Month 0',
      align: 'center' as const,
      cell: (row: CohortMonthRow) => <span className="font-mono text-emerald-600 font-bold">{row.month0RetentionPct}%</span>,
    },
    {
      key: 'month1RetentionPct',
      header: 'Month 1',
      align: 'center' as const,
      cell: (row: CohortMonthRow) => <span className="font-mono text-indigo-600 font-bold">{row.month1RetentionPct}%</span>,
    },
    {
      key: 'month2RetentionPct',
      header: 'Month 2',
      align: 'center' as const,
      cell: (row: CohortMonthRow) => <span className="font-mono text-slate-600 font-bold">{row.month2RetentionPct}%</span>,
    },
    {
      key: 'month3RetentionPct',
      header: 'Month 3',
      align: 'center' as const,
      cell: (row: CohortMonthRow) => <span className="font-mono text-slate-600 font-bold">{row.month3RetentionPct}%</span>,
    },
    {
      key: 'averageCohortLtv',
      header: 'Avg Cohort LTV',
      align: 'right' as const,
      cell: (row: CohortMonthRow) => <span className="font-bold text-emerald-600">{formatCurrency(row.averageCohortLtv)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Monthly Cohort Retention & Cumulative LTV Heatmap Matrix"
        subtitle="Track customer retention decay rates across monthly signup cohorts and average cumulative LTV progression."
      />

      <Card title="Monthly Cohort Retention Matrix Table">
        <Table columns={columns} data={cohorts} keyExtractor={r => r.cohortMonth} />
      </Card>
    </div>
  );
};
