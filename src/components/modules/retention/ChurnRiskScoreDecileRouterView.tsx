import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnRiskScoreDecileRouterService, ChurnDecileRouterRecord } from '../../../services/churnRiskScoreDecileRouterService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, BarChart2, DollarSign } from 'lucide-react';

export const ChurnRiskScoreDecileRouterView: React.FC = () => {
  const records = useMemo(() => churnRiskScoreDecileRouterService.getAll(), []);

  const columns = [
    {
      key: 'decileBand',
      header: 'Churn Decile Band',
      sortable: true,
      cell: (row: ChurnDecileRouterRecord) => (
        <Badge variant={row.decileBand.includes('Decile 1') ? 'danger' : 'warning'} size="sm">
          {row.decileBand}
        </Badge>
      ),
    },
    {
      key: 'memberCount',
      header: 'Member Count',
      align: 'center' as const,
      cell: (row: ChurnDecileRouterRecord) => <span className="font-bold font-mono text-indigo-600">{row.memberCount} members</span>,
    },
    {
      key: 'ltvAtRiskUsd',
      header: 'LTV At Risk ($)',
      align: 'right' as const,
      cell: (row: ChurnDecileRouterRecord) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.ltvAtRiskUsd)}</span>,
    },
    {
      key: 'assignedPlaybookCode',
      header: 'Assigned Playbook Code',
      align: 'right' as const,
      cell: (row: ChurnDecileRouterRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.assignedPlaybookCode}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Decile Risk Score Playbook Router & LTV Matrix"
        subtitle="Analyze decile risk bands (Decile 1 Top 10% Risk to Decile 10 Low Risk) and automated playbook routers."
      />

      <Card title="Churn Risk Decile Router Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
