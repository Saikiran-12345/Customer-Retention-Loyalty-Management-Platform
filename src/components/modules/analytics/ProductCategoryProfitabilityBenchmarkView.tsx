import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryProfitabilityBenchmarkService, CategoryBenchmarkItem } from '../../../services/productCategoryProfitabilityBenchmarkService';
import { DollarSign, Award, TrendingUp, BarChart2 } from 'lucide-react';

export const ProductCategoryProfitabilityBenchmarkView: React.FC = () => {
  const benchmarks = useMemo(() => productCategoryProfitabilityBenchmarkService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryBenchmarkItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'industryBenchmarkMarginPct',
      header: 'Industry Benchmark Margin',
      align: 'center' as const,
      cell: (row: CategoryBenchmarkItem) => <span className="font-mono text-slate-500">{row.industryBenchmarkMarginPct}%</span>,
    },
    {
      key: 'realizedGrossMarginPct',
      header: 'Realized Gross Margin',
      align: 'center' as const,
      cell: (row: CategoryBenchmarkItem) => <span className="font-bold font-mono text-emerald-600">{row.realizedGrossMarginPct}%</span>,
    },
    {
      key: 'outperformancePct',
      header: 'Outperformance Variance',
      align: 'right' as const,
      cell: (row: CategoryBenchmarkItem) => <span className="font-extrabold font-mono text-indigo-600">+{row.outperformancePct}%</span>,
    },
    {
      key: 'benchmarkRating',
      header: 'Benchmark Rating',
      align: 'right' as const,
      cell: (row: CategoryBenchmarkItem) => (
        <Badge variant="success" size="sm">
          {row.benchmarkRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Gross Margin Industry Benchmark Comparison Matrix"
        subtitle="Compare catalog category realized gross margin percentages against global industry benchmark standards."
      />

      <Card title="Category Margin Industry Benchmarks Table">
        <Table columns={columns} data={benchmarks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
