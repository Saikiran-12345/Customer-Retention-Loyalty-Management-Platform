import React, { useMemo } from 'react';
import { PageHeader, Card, Table } from '../../common';
import { customerCohortService } from '../../../services/customerCohortService';
import { CohortLtvProjection } from '../../../utils/cohortAnalyzer';
import { formatCurrency } from '../../../utils/formatters';

export const CustomerCohortAnalysisView: React.FC = () => {
  const cohortProjections = useMemo(() => customerCohortService.getCohortProjections(), []);

  const columns = [
    {
      key: 'cohortMonth',
      header: 'Cohort Month',
      sortable: true,
      cell: (row: CohortLtvProjection) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.cohortMonth}</span>,
    },
    {
      key: 'initialSize',
      header: 'Initial Size',
      align: 'right' as const,
      cell: (row: CohortLtvProjection) => <span>{row.initialSize} members</span>,
    },
    {
      key: 'month1Ltv',
      header: 'M1 LTV',
      align: 'right' as const,
      cell: (row: CohortLtvProjection) => <span>{formatCurrency(row.month1Ltv)}</span>,
    },
    {
      key: 'month6Ltv',
      header: 'M6 LTV',
      align: 'right' as const,
      cell: (row: CohortLtvProjection) => <span>{formatCurrency(row.month6Ltv)}</span>,
    },
    {
      key: 'forecastedLifetimeValue',
      header: 'Projected LTV',
      align: 'right' as const,
      cell: (row: CohortLtvProjection) => <span className="font-bold text-indigo-600 dark:text-indigo-400">{formatCurrency(row.forecastedLifetimeValue)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Cohort LTV Forecast Matrix" subtitle="Track cumulative customer value progression per registration cohort." />
      <Card title="Cohort Value Progression Audit">
        <Table columns={columns} data={cohortProjections} keyExtractor={r => r.cohortMonth} />
      </Card>
    </div>
  );
};
