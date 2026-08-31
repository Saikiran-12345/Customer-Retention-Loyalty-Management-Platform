import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryMarginService, CategoryMarginMetric } from '../../../services/productCategoryMarginService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, PieChart, TrendingUp } from 'lucide-react';

export const ProductCategoryMarginView: React.FC = () => {
  const margins = useMemo(() => productCategoryMarginService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryMarginMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'totalGrossRevenueUsd',
      header: 'Gross Revenue',
      align: 'right' as const,
      cell: (row: CategoryMarginMetric) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalGrossRevenueUsd)}</span>,
    },
    {
      key: 'totalCogsUsd',
      header: 'Cost of Goods Sold (COGS)',
      align: 'right' as const,
      cell: (row: CategoryMarginMetric) => <span className="font-mono text-slate-500">{formatCurrency(row.totalCogsUsd)}</span>,
    },
    {
      key: 'grossMarginPct',
      header: 'Gross Margin %',
      align: 'center' as const,
      cell: (row: CategoryMarginMetric) => <span className="font-bold font-mono text-indigo-600">{row.grossMarginPct}%</span>,
    },
    {
      key: 'topProfitableSku',
      header: 'Top Margin SKU',
      align: 'right' as const,
      cell: (row: CategoryMarginMetric) => <span className="font-mono text-xs text-slate-400">{row.topProfitableSku}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Profit Margin & COGS Analytics Matrix"
        subtitle="Analyze gross revenue breakdown, cost of goods sold (COGS), margin percentages, and top profit SKUs."
      />

      <Card title="Product Category Margin Audit Table">
        <Table columns={columns} data={margins} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
