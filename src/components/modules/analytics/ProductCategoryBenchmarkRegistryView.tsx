import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryBenchmarkRegistryService, CategoryBenchmarkRegistryRecord } from '../../../services/productCategoryBenchmarkRegistryService';
import { DollarSign, Award, TrendingUp, BarChart2 } from 'lucide-react';

export const ProductCategoryBenchmarkRegistryView: React.FC = () => {
  const records = useMemo(() => productCategoryBenchmarkRegistryService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryBenchmarkRegistryRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'industryBenchmarkMarginPct',
      header: 'Industry Benchmark %',
      align: 'center' as const,
      cell: (row: CategoryBenchmarkRegistryRecord) => <span className="font-mono text-slate-500">{row.industryBenchmarkMarginPct}%</span>,
    },
    {
      key: 'realizedGrossMarginPct',
      header: 'Realized Margin %',
      align: 'center' as const,
      cell: (row: CategoryBenchmarkRegistryRecord) => <span className="font-bold font-mono text-emerald-600">{row.realizedGrossMarginPct}%</span>,
    },
    {
      key: 'varianceOutperformancePct',
      header: 'Outperformance Variance',
      align: 'right' as const,
      cell: (row: CategoryBenchmarkRegistryRecord) => <span className="font-extrabold font-mono text-indigo-600">+{row.varianceOutperformancePct}%</span>,
    },
    {
      key: 'benchmarkGrade',
      header: 'Rating',
      align: 'right' as const,
      cell: (row: CategoryBenchmarkRegistryRecord) => (
        <Badge variant="success" size="sm">
          {row.benchmarkGrade.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Catalog Category Gross Margin Industry Benchmark Registry"
        subtitle="Audit realized category gross margin percentages against global industry benchmarks."
      />

      <Card title="Category Benchmark Registry Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
