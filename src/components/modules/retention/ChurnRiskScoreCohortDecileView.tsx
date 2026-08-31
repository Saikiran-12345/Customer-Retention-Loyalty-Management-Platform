import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnRiskScoreCohortDecileService, ChurnDecileGroup } from '../../../services/churnRiskScoreCohortDecileService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, BarChart2, DollarSign } from 'lucide-react';

export const ChurnRiskScoreCohortDecileView: React.FC = () => {
  const deciles = useMemo(() => churnRiskScoreCohortDecileService.getAll(), []);

  const columns = [
    {
      key: 'decileBand',
      header: 'Churn Risk Decile Band',
      sortable: true,
      cell: (row: ChurnDecileGroup) => (
        <Badge variant={row.decileBand.includes('Decile 1') ? 'danger' : 'warning'} size="sm">
          {row.decileBand}
        </Badge>
      ),
    },
    {
      key: 'customerCount',
      header: 'Customer Count',
      align: 'center' as const,
      cell: (row: ChurnDecileGroup) => <span className="font-bold font-mono text-indigo-600">{row.customerCount} members</span>,
    },
    {
      key: 'totalLtvAtRiskUsd',
      header: 'LTV At Risk ($)',
      align: 'right' as const,
      cell: (row: ChurnDecileGroup) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.totalLtvAtRiskUsd)}</span>,
    },
    {
      key: 'recommendedMitigationPlaybook',
      header: 'Recommended Playbook',
      cell: (row: ChurnDecileGroup) => <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{row.recommendedMitigationPlaybook}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Risk Score Decile Breakdown & Action Matrix"
        subtitle="Analyze customer base distribution by risk decile bands (Top 10% Risk to Low Risk Deciles)."
      />

      <Card title="Churn Risk Deciles Table">
        <Table columns={columns} data={deciles} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
