import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnRiskDistributionService, RiskBucketDistribution } from '../../../services/churnRiskDistributionService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, Users, PieChart, DollarSign } from 'lucide-react';

export const ChurnRiskDistributionView: React.FC = () => {
  const distributions = useMemo(() => churnRiskDistributionService.getAll(), []);

  const columns = [
    {
      key: 'riskBand',
      header: 'Churn Risk Band',
      sortable: true,
      cell: (row: RiskBucketDistribution) => (
        <Badge variant={row.riskBand.includes('Critical') || row.riskBand.includes('High') ? 'danger' : row.riskBand.includes('Medium') ? 'warning' : 'success'} size="sm">
          {row.riskBand}
        </Badge>
      ),
    },
    {
      key: 'totalCustomerCount',
      header: 'Customer Count',
      align: 'center' as const,
      cell: (row: RiskBucketDistribution) => <span className="font-bold font-mono text-indigo-600">{row.totalCustomerCount} members</span>,
    },
    {
      key: 'percentageOfBasePct',
      header: 'Base Share %',
      align: 'center' as const,
      cell: (row: RiskBucketDistribution) => <span className="font-mono text-slate-600">{row.percentageOfBasePct}%</span>,
    },
    {
      key: 'totalLtvAtRiskUsd',
      header: 'Total LTV At Risk ($)',
      align: 'right' as const,
      cell: (row: RiskBucketDistribution) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.totalLtvAtRiskUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Base Churn Risk Score Bucket Distribution & LTV Exposure"
        subtitle="Analyze customer base distribution across low, medium, high, and critical churn risk bands."
      />

      <Card title="Churn Risk Bucket Distribution Table">
        <Table columns={columns} data={distributions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
