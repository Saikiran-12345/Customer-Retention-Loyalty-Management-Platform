import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnScoreSensitivitySlaBenchmarkService, ChurnSlaBenchmarkItem } from '../../../services/churnScoreSensitivitySlaBenchmarkService';
import { ShieldAlert, Clock, Award, ShieldCheck } from 'lucide-react';

export const ChurnScoreSensitivitySlaBenchmarkView: React.FC = () => {
  const benchmarks = useMemo(() => churnScoreSensitivitySlaBenchmarkService.getAll(), []);

  const columns = [
    {
      key: 'riskBand',
      header: 'Churn Risk Band',
      sortable: true,
      cell: (row: ChurnSlaBenchmarkItem) => <span className="font-bold text-slate-900 dark:text-white">{row.riskBand}</span>,
    },
    {
      key: 'slaTargetOutreachHours',
      header: 'SLA Outreach Target',
      align: 'center' as const,
      cell: (row: ChurnSlaBenchmarkItem) => <span className="font-bold font-mono text-indigo-600">{row.slaTargetOutreachHours} hrs</span>,
    },
    {
      key: 'actualAvgOutreachHours',
      header: 'Actual Response Time',
      align: 'center' as const,
      cell: (row: ChurnSlaBenchmarkItem) => <span className="font-bold font-mono text-emerald-600">{row.actualAvgOutreachHours} hrs</span>,
    },
    {
      key: 'complianceRatePct',
      header: 'SLA Compliance %',
      align: 'right' as const,
      cell: (row: ChurnSlaBenchmarkItem) => <span className="font-bold font-mono text-emerald-600">{row.complianceRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Outreach SLA Compliance Benchmark Matrix"
        subtitle="Audit average outreach response hours across critical and high churn risk account bands."
      />

      <Card title="Churn Outreach SLA Benchmarks Table">
        <Table columns={columns} data={benchmarks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
