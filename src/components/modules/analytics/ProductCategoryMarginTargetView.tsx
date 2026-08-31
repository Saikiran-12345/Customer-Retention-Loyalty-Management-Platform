import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryMarginTargetService, CategoryMarginTargetItem } from '../../../services/productCategoryMarginTargetService';
import { DollarSign, Target, TrendingUp } from 'lucide-react';

export const ProductCategoryMarginTargetView: React.FC = () => {
  const targets = useMemo(() => productCategoryMarginTargetService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryMarginTargetItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'targetGrossMarginPct',
      header: 'Target Margin %',
      align: 'center' as const,
      cell: (row: CategoryMarginTargetItem) => <span className="font-bold font-mono text-indigo-600">{row.targetGrossMarginPct}%</span>,
    },
    {
      key: 'actualGrossMarginPct',
      header: 'Actual Margin %',
      align: 'center' as const,
      cell: (row: CategoryMarginTargetItem) => <span className="font-bold font-mono text-emerald-600">{row.actualGrossMarginPct}%</span>,
    },
    {
      key: 'variancePct',
      header: 'Variance',
      align: 'right' as const,
      cell: (row: CategoryMarginTargetItem) => (
        <span className={`font-bold font-mono ${row.variancePct >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {row.variancePct >= 0 ? `+${row.variancePct}%` : `${row.variancePct}%`}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Target Status',
      align: 'right' as const,
      cell: (row: CategoryMarginTargetItem) => (
        <Badge variant={row.status === 'exceeding_target' ? 'success' : row.status === 'on_target' ? 'primary' : 'danger'} size="sm">
          {row.status.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Profit Margin SLA Benchmark Targets"
        subtitle="Compare target gross margin percentages versus actual realized category margins and variances."
      />

      <Card title="Category Margin Targets Table">
        <Table columns={columns} data={targets} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
