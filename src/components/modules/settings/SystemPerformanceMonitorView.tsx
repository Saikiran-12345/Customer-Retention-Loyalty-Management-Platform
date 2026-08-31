import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { systemPerformanceMonitorService, PerformanceHealthMetric } from '../../../services/systemPerformanceMonitorService';
import { Cpu, Server, Activity, CheckCircle2 } from 'lucide-react';

export const SystemPerformanceMonitorView: React.FC = () => {
  const metrics = useMemo(() => systemPerformanceMonitorService.getAll(), []);

  const columns = [
    {
      key: 'subsystemName',
      header: 'System Subsystem Component',
      sortable: true,
      cell: (row: PerformanceHealthMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.subsystemName}</span>,
    },
    {
      key: 'averageResponseTimeMs',
      header: 'Avg Latency SLA',
      align: 'center' as const,
      cell: (row: PerformanceHealthMetric) => <span className="font-bold font-mono text-indigo-600">{row.averageResponseTimeMs} ms</span>,
    },
    {
      key: 'cpuUsagePercentage',
      header: 'CPU Usage',
      align: 'center' as const,
      cell: (row: PerformanceHealthMetric) => <span className="font-mono text-slate-600">{row.cpuUsagePercentage}%</span>,
    },
    {
      key: 'memoryAllocatedMb',
      header: 'Memory Allocated',
      align: 'center' as const,
      cell: (row: PerformanceHealthMetric) => <span className="font-mono text-slate-600">{row.memoryAllocatedMb} MB</span>,
    },
    {
      key: 'healthStatus',
      header: 'Health Status',
      align: 'right' as const,
      cell: (row: PerformanceHealthMetric) => (
        <Badge variant={row.healthStatus === 'healthy' ? 'success' : row.healthStatus === 'degraded' ? 'warning' : 'danger'} size="sm">
          {row.healthStatus.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Health, CPU Memory Allocation & API Latency Monitor"
        subtitle="Real-time browser engine performance diagnostics, memory allocation, and latency SLA metrics."
      />

      <Card title="System Subsystem Health Monitor Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
