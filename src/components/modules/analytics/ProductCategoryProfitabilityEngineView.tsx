import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryProfitabilityEngineService, CategoryContributionItem } from '../../../services/productCategoryProfitabilityEngineService';
import { DollarSign, Award, BarChart2, PieChart } from 'lucide-react';

export const ProductCategoryProfitabilityEngineView: React.FC = () => {
  const contributions = useMemo(() => productCategoryProfitabilityEngineService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryContributionItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'revenueContributionPct',
      header: 'Revenue Share %',
      align: 'center' as const,
      cell: (row: CategoryContributionItem) => <span className="font-bold font-mono text-indigo-600">{row.revenueContributionPct}%</span>,
    },
    {
      key: 'profitContributionPct',
      header: 'Profit Share %',
      align: 'center' as const,
      cell: (row: CategoryContributionItem) => <span className="font-bold font-mono text-emerald-600">{row.profitContributionPct}%</span>,
    },
    {
      key: 'overallCategoryGrade',
      header: 'Category Performance Grade',
      align: 'right' as const,
      cell: (row: CategoryContributionItem) => (
        <Badge variant="success" size="sm">
          GRADE {row.overallCategoryGrade}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Net Profit & Revenue Contribution Matrix"
        subtitle="Compare gross revenue contribution vs net profit contribution across catalog categories."
      />

      <Card title="Category Profit Contribution Table">
        <Table columns={columns} data={contributions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
