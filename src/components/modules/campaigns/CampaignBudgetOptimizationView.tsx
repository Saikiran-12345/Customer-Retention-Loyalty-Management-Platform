import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignBudgetOptimizationService, CampaignBudgetAllocation } from '../../../services/campaignBudgetOptimizationService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingUp, RefreshCw, BarChart2 } from 'lucide-react';

export const CampaignBudgetOptimizationView: React.FC = () => {
  const allocations = useMemo(() => campaignBudgetOptimizationService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Channel',
      sortable: true,
      cell: (row: CampaignBudgetAllocation) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'currentMonthlyBudgetUsd',
      header: 'Current Monthly Budget',
      align: 'right' as const,
      cell: (row: CampaignBudgetAllocation) => <span className="font-mono text-slate-500">{formatCurrency(row.currentMonthlyBudgetUsd)}</span>,
    },
    {
      key: 'recommendedMonthlyBudgetUsd',
      header: 'AI Recommended Budget',
      align: 'right' as const,
      cell: (row: CampaignBudgetAllocation) => <span className="font-bold font-mono text-indigo-600">{formatCurrency(row.recommendedMonthlyBudgetUsd)}</span>,
    },
    {
      key: 'projectedRoasUpliftPct',
      header: 'Est. ROAS Uplift',
      align: 'center' as const,
      cell: (row: CampaignBudgetAllocation) => <span className="font-bold font-mono text-emerald-600">+{row.projectedRoasUpliftPct}%</span>,
    },
    {
      key: 'allocationStatus',
      header: 'Rebalance Status',
      align: 'right' as const,
      cell: (row: CampaignBudgetAllocation) => (
        <Badge variant={row.allocationStatus === 'optimized' ? 'success' : 'warning'} size="sm">
          {row.allocationStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign Channel Budget Rebalancing & ROAS Optimization"
        subtitle="Reallocate monthly ad budgets based on channel ROAS performance to maximize net revenue."
      />

      <Card title="Campaign Budget Optimization Audit Table">
        <Table columns={columns} data={allocations} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
