import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { enterpriseSystemStatusRegistryService, SystemStatusRegistryItem } from '../../../services/enterpriseSystemStatusRegistryService';
import { ShieldCheck, Activity, Cpu, CheckCircle2 } from 'lucide-react';

export const EnterpriseSystemStatusRegistryView: React.FC = () => {
  const items = useMemo(() => enterpriseSystemStatusRegistryService.getAll(), []);

  const columns = [
    {
      key: 'serviceComponent',
      header: 'Microservice Component',
      sortable: true,
      cell: (row: SystemStatusRegistryItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.serviceComponent}</span>,
    },
    {
      key: 'uptimePercentage',
      header: 'Uptime %',
      align: 'center' as const,
      cell: (row: SystemStatusRegistryItem) => <span className="font-bold font-mono text-emerald-600">{row.uptimePercentage}%</span>,
    },
    {
      key: 'avgResponseTimeMs',
      header: 'Avg Response Latency',
      align: 'center' as const,
      cell: (row: SystemStatusRegistryItem) => <span className="font-mono text-indigo-600 font-bold">{row.avgResponseTimeMs} ms</span>,
    },
    {
      key: 'serviceStatus',
      header: 'Health Status',
      align: 'right' as const,
      cell: (row: SystemStatusRegistryItem) => (
        <Badge variant="success" size="sm">
          OPERATIONAL
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Customer Retention Platform System Health & Service Status"
        subtitle="Audit real-time microservice latency, API uptime percentages, and operational health status."
      />

      <Card title="System Status Registry Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
