import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnSlaBenchmarkEngineService, ChurnSlaBenchmarkEngineRecord } from '../../../services/churnSlaBenchmarkEngineService';
import { ShieldAlert, Clock, Award, ShieldCheck } from 'lucide-react';

export const ChurnSlaBenchmarkEngineView: React.FC = () => {
  const records = useMemo(() => churnSlaBenchmarkEngineService.getAll(), []);

  const columns = [
    {
      key: 'riskBand',
      header: 'Churn Risk Band',
      sortable: true,
      cell: (row: ChurnSlaBenchmarkEngineRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.riskBand}</span>,
    },
    {
      key: 'targetSlaHours',
      header: 'SLA Target Hours',
      align: 'center' as const,
      cell: (row: ChurnSlaBenchmarkEngineRecord) => <span className="font-bold font-mono text-indigo-600">{row.targetSlaHours} hrs</span>,
    },
    {
      key: 'actualAvgResponseHours',
      header: 'Actual Response Time',
      align: 'center' as const,
      cell: (row: ChurnSlaBenchmarkEngineRecord) => <span className="font-bold font-mono text-emerald-600">{row.actualAvgResponseHours} hrs</span>,
    },
    {
      key: 'slaCompliancePct',
      header: 'SLA Compliance %',
      align: 'right' as const,
      cell: (row: ChurnSlaBenchmarkEngineRecord) => <span className="font-bold font-mono text-emerald-600">{row.slaCompliancePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Outreach SLA Compliance Benchmark Engine"
        subtitle="Audit average outreach response hours across critical and high churn risk account bands."
      />

      <Card title="Churn SLA Benchmarks Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
