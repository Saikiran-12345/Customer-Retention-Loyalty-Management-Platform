import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackDiscountOptimizerService, DiscountOptimizationRule } from '../../../services/winbackDiscountOptimizerService';
import { formatCurrency } from '../../../utils/formatters';
import { Tag, RefreshCw, DollarSign, Sparkles } from 'lucide-react';

export const WinbackDiscountOptimizerView: React.FC = () => {
  const rules = useMemo(() => winbackDiscountOptimizerService.getAll(), []);

  const columns = [
    {
      key: 'customerSegment',
      header: 'Inactive Customer Segment',
      sortable: true,
      cell: (row: DiscountOptimizationRule) => <span className="font-bold text-slate-900 dark:text-white">{row.customerSegment}</span>,
    },
    {
      key: 'optimalDiscountPct',
      header: 'Optimal Discount %',
      align: 'center' as const,
      cell: (row: DiscountOptimizationRule) => <span className="font-bold font-mono text-emerald-600">{row.optimalDiscountPct}% OFF</span>,
    },
    {
      key: 'expectedRecoveryYieldPct',
      header: 'Expected Recovery Yield',
      align: 'center' as const,
      cell: (row: DiscountOptimizationRule) => <span className="font-bold font-mono text-indigo-600">{row.expectedRecoveryYieldPct}%</span>,
    },
    {
      key: 'recommendedIncentiveType',
      header: 'Recommended Incentive',
      cell: (row: DiscountOptimizationRule) => (
        <Badge variant="primary" size="sm">
          {row.recommendedIncentiveType.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'netMarginUpliftUsd',
      header: 'Net Margin Uplift ($)',
      align: 'right' as const,
      cell: (row: DiscountOptimizationRule) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginUpliftUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Campaign Price Elasticity & Optimal Discount Rate Calculator"
        subtitle="Calculate optimal discount percentages and re-engagement incentives to maximize net margin recovery."
      />

      <Card title="Win-Back Discount Rate Optimizations Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
