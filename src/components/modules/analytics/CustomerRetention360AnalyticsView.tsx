import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerRetention360AnalyticsService, Retention360Metric } from '../../../services/customerRetention360AnalyticsService';
import { ShieldCheck, Activity, Users, Clock } from 'lucide-react';

export const CustomerRetention360AnalyticsView: React.FC = () => {
  const metrics = useMemo(() => customerRetention360AnalyticsService.getAll(), []);

  const columns = [
    {
      key: 'customerSegment',
      header: 'Customer Segment Cohort',
      sortable: true,
      cell: (row: Retention360Metric) => <span className="font-bold text-slate-900 dark:text-white">{row.customerSegment}</span>,
    },
    {
      key: 'retentionHealthScore',
      header: 'Retention Health Index',
      align: 'center' as const,
      cell: (row: Retention360Metric) => <span className="font-bold font-mono text-emerald-600 text-base">{row.retentionHealthScore} / 100</span>,
    },
    {
      key: 'repeatPurchaseRatePct',
      header: 'Repeat Purchase Rate %',
      align: 'center' as const,
      cell: (row: Retention360Metric) => <span className="font-bold font-mono text-indigo-600">{row.repeatPurchaseRatePct}%</span>,
    },
    {
      key: 'averageCustomerLifespanMonths',
      header: 'Avg Lifespan',
      align: 'center' as const,
      cell: (row: Retention360Metric) => <span className="font-mono text-slate-600">{row.averageCustomerLifespanMonths} months</span>,
    },
    {
      key: 'churnRatePct',
      header: 'Annual Churn Rate',
      align: 'right' as const,
      cell: (row: Retention360Metric) => <span className="font-bold font-mono text-rose-600">{row.churnRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Retention 360° Health Index & Repeat Purchase Matrix"
        subtitle="Track holistic 360° retention health scores, repeat purchase rates, customer lifespan, and annual churn."
      />

      <Card title="Retention 360° Metrics Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
