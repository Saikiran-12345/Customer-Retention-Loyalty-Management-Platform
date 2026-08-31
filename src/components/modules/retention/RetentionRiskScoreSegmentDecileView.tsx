import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { retentionRiskScoreSegmentDecileService, RetentionDecileItem } from '../../../services/retentionRiskScoreSegmentDecileService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, BarChart2, DollarSign } from 'lucide-react';

export const RetentionRiskScoreSegmentDecileView: React.FC = () => {
  const items = useMemo(() => retentionRiskScoreSegmentDecileService.getAll(), []);

  const columns = [
    {
      key: 'decileBand',
      header: 'Churn Risk Decile Band',
      sortable: true,
      cell: (row: RetentionDecileItem) => (
        <Badge variant={row.decileBand.includes('Decile 1') ? 'danger' : 'warning'} size="sm">
          {row.decileBand}
        </Badge>
      ),
    },
    {
      key: 'customerCount',
      header: 'Customer Count',
      align: 'center' as const,
      cell: (row: RetentionDecileItem) => <span className="font-bold font-mono text-indigo-600">{row.customerCount} members</span>,
    },
    {
      key: 'ltvAtRiskUsd',
      header: 'LTV At Risk ($)',
      align: 'right' as const,
      cell: (row: RetentionDecileItem) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.ltvAtRiskUsd)}</span>,
    },
    {
      key: 'recommendedPlaybook',
      header: 'Recommended Playbook',
      cell: (row: RetentionDecileItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.recommendedPlaybook}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Risk Decile Band Distribution & Playbook Router"
        subtitle="Analyze customer base distribution across churn risk deciles (Top 10% Risk to Low Risk)."
      />

      <Card title="Churn Risk Deciles Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
