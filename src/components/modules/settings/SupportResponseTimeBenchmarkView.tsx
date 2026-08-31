import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportResponseTimeBenchmarkService, ResponseTimeBenchmarkItem } from '../../../services/supportResponseTimeBenchmarkService';
import { Headset, Clock, Award, ShieldCheck } from 'lucide-react';

export const SupportResponseTimeBenchmarkView: React.FC = () => {
  const benchmarks = useMemo(() => supportResponseTimeBenchmarkService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Support Channel',
      sortable: true,
      cell: (row: ResponseTimeBenchmarkItem) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'averageFirstResponseTimeSeconds',
      header: 'Avg First Response',
      align: 'center' as const,
      cell: (row: ResponseTimeBenchmarkItem) => <span className="font-bold font-mono text-indigo-600">{row.averageFirstResponseTimeSeconds} seconds</span>,
    },
    {
      key: 'slaTargetResponseTimeSeconds',
      header: 'SLA Target Time',
      align: 'center' as const,
      cell: (row: ResponseTimeBenchmarkItem) => <span className="font-mono text-slate-500">{row.slaTargetResponseTimeSeconds} seconds</span>,
    },
    {
      key: 'slaComplianceRatePct',
      header: 'SLA Compliance %',
      align: 'center' as const,
      cell: (row: ResponseTimeBenchmarkItem) => <span className="font-bold font-mono text-emerald-600">{row.slaComplianceRatePct}%</span>,
    },
    {
      key: 'benchmarkStatus',
      header: 'Benchmark SLA',
      align: 'right' as const,
      cell: (row: ResponseTimeBenchmarkItem) => (
        <Badge variant={row.benchmarkStatus === 'exceeding_sla' ? 'success' : 'primary'} size="sm">
          {row.benchmarkStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support First Response Time SLA Benchmark Matrix"
        subtitle="Audit average first response times across Live Chat, Phone Concierge, Email, and DMs against SLA targets."
      />

      <Card title="Response Time SLA Benchmarks Table">
        <Table columns={columns} data={benchmarks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
