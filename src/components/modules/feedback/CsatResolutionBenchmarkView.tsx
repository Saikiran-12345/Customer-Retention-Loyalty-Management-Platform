import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { csatResolutionBenchmarkService, CsatBenchmarkMetric } from '../../../services/csatResolutionBenchmarkService';
import { evaluateDepartmentEfficiency } from '../../../utils/csatResolutionBenchmarkEngine';
import { Headset, Award, Clock } from 'lucide-react';

export const CsatResolutionBenchmarkView: React.FC = () => {
  const metrics = useMemo(() => csatResolutionBenchmarkService.getAll(), []);
  const ratings = useMemo(() => evaluateDepartmentEfficiency(metrics), [metrics]);

  const columns = [
    {
      key: 'departmentName',
      header: 'Support Department',
      sortable: true,
      cell: (row: CsatBenchmarkMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.departmentName}</span>,
    },
    {
      key: 'averageResolutionTimeHours',
      header: 'Avg Resolution SLA',
      align: 'center' as const,
      cell: (row: CsatBenchmarkMetric) => <span className="font-bold font-mono text-indigo-600">{row.averageResolutionTimeHours} hrs</span>,
    },
    {
      key: 'firstContactResolutionRatePct',
      header: 'First-Contact Resolution',
      align: 'center' as const,
      cell: (row: CsatBenchmarkMetric) => <span className="font-bold font-mono text-emerald-600">{row.firstContactResolutionRatePct}%</span>,
    },
    {
      key: 'customerSatisfactionScoreAvg',
      header: 'Avg CSAT Score',
      align: 'right' as const,
      cell: (row: CsatBenchmarkMetric) => <span className="font-bold font-mono text-amber-600">{row.customerSatisfactionScoreAvg} / 5.0</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSAT Resolution Time SLA Benchmarks & First-Contact Resolution Matrix"
        subtitle="Track department resolution time SLAs, first-contact resolution percentages, and average CSAT ratings."
      />

      <Card title="Support Department Benchmark Audit Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
