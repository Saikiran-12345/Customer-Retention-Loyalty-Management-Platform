import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryProfitabilityRankingMatrixService, CategoryProfitRankingRecord } from '../../../services/productCategoryProfitabilityRankingMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Award, DollarSign, TrendingUp, BarChart2 } from 'lucide-react';

export const ProductCategoryProfitabilityRankingMatrixView: React.FC = () => {
  const records = useMemo(() => productCategoryProfitabilityRankingMatrixService.getAll(), []);

  const columns = [
    {
      key: 'rankIndex',
      header: 'Rank',
      align: 'center' as const,
      cell: (row: CategoryProfitRankingRecord) => <span className="font-extrabold font-mono text-indigo-600">#{row.rankIndex}</span>,
    },
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryProfitRankingRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'grossRevenueUsd',
      header: 'Gross Revenue ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitRankingRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.grossRevenueUsd)}</span>,
    },
    {
      key: 'netMarginProfitUsd',
      header: 'Net Profit ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitRankingRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginProfitUsd)}</span>,
    },
    {
      key: 'performanceGrade',
      header: 'Grade',
      align: 'right' as const,
      cell: (row: CategoryProfitRankingRecord) => (
        <Badge variant="success" size="sm">
          GRADE {row.performanceGrade}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Net Profitability Leaderboard & Ranking Matrix"
        subtitle="Rank catalog categories by gross revenue, net margin profit dollars, and performance grades."
      />

      <Card title="Category Profitability Leaderboard Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
