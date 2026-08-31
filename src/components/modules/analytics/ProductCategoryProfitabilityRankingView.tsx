import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryProfitabilityRankingService, CategoryProfitabilityRank } from '../../../services/productCategoryProfitabilityRankingService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingUp, Award, BarChart2 } from 'lucide-react';

export const ProductCategoryProfitabilityRankingView: React.FC = () => {
  const ranks = useMemo(() => productCategoryProfitabilityRankingService.getAll(), []);

  const columns = [
    {
      key: 'rankPosition',
      header: 'Profitability Rank',
      align: 'center' as const,
      cell: (row: CategoryProfitabilityRank) => <span className="font-bold font-mono text-amber-500 text-base">#{row.rankPosition}</span>,
    },
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryProfitabilityRank) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'grossRevenueUsd',
      header: 'Gross Revenue',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityRank) => <span className="font-mono text-slate-500">{formatCurrency(row.grossRevenueUsd)}</span>,
    },
    {
      key: 'netProfitMarginUsd',
      header: 'Net Profit Margin ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityRank) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netProfitMarginUsd)}</span>,
    },
    {
      key: 'netProfitMarginPct',
      header: 'Net Profit Margin %',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityRank) => <span className="font-bold font-mono text-indigo-600">{row.netProfitMarginPct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Net Profitability & COGS Margin Ranking"
        subtitle="Rank catalog categories by net dollar profit margins, COGS cost subtractions, and profit margin percentages."
      />

      <Card title="Category Profitability Ranking Table">
        <Table columns={columns} data={ranks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
