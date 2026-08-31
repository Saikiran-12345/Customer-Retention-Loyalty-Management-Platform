import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerChurnDecileMasterEngineService, ChurnDecileMasterItem } from '../../../services/customerChurnDecileMasterEngineService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, BarChart2, DollarSign } from 'lucide-react';

export const CustomerChurnDecileMasterEngineView: React.FC = () => {
  const items = useMemo(() => customerChurnDecileMasterEngineService.getAll(), []);

  const columns = [
    {
      key: 'decileRank',
      header: 'Churn Decile Rank',
      sortable: true,
      cell: (row: ChurnDecileMasterItem) => (
        <Badge variant={row.decileRank.includes('Decile 1') ? 'danger' : 'warning'} size="sm">
          {row.decileRank}
        </Badge>
      ),
    },
    {
      key: 'riskScoreRange',
      header: 'Risk Score Range',
      align: 'center' as const,
      cell: (row: ChurnDecileMasterItem) => <span className="font-bold font-mono text-rose-600">{row.riskScoreRange}</span>,
    },
    {
      key: 'memberCount',
      header: 'Member Count',
      align: 'center' as const,
      cell: (row: ChurnDecileMasterItem) => <span className="font-bold font-mono text-indigo-600">{row.memberCount} members</span>,
    },
    {
      key: 'totalLtvAtRiskUsd',
      header: 'LTV At Risk ($)',
      align: 'right' as const,
      cell: (row: ChurnDecileMasterItem) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.totalLtvAtRiskUsd)}</span>,
    },
    {
      key: 'assignedPlaybookCode',
      header: 'Assigned Playbook Code',
      align: 'right' as const,
      cell: (row: ChurnDecileMasterItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.assignedPlaybookCode}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Base Churn Risk Decile Master Router & LTV Exposure Matrix"
        subtitle="Analyze decile risk bands (Decile 1 Top 10% Risk to Decile 10 Low Risk) and automated playbook routers."
      />

      <Card title="Churn Risk Decile Master Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
