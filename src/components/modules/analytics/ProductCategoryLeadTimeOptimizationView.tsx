import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryLeadTimeOptimizationService, LeadTimeOptimizationItem } from '../../../services/productCategoryLeadTimeOptimizationService';
import { ShieldCheck, Package, Clock } from 'lucide-react';

export const ProductCategoryLeadTimeOptimizationView: React.FC = () => {
  const items = useMemo(() => productCategoryLeadTimeOptimizationService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: LeadTimeOptimizationItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'recommendedSafetyStockUnits',
      header: 'Optimized Safety Stock',
      align: 'center' as const,
      cell: (row: LeadTimeOptimizationItem) => <span className="font-bold font-mono text-indigo-600">{row.recommendedSafetyStockUnits} units</span>,
    },
    {
      key: 'bufferDaysAdded',
      header: 'Buffer Days Added',
      align: 'center' as const,
      cell: (row: LeadTimeOptimizationItem) => <span className="font-mono text-slate-600">+{row.bufferDaysAdded} days</span>,
    },
    {
      key: 'stockoutPreventionRatePct',
      header: 'Stockout Prevention Rate',
      align: 'right' as const,
      cell: (row: LeadTimeOptimizationItem) => <span className="font-bold font-mono text-emerald-600">{row.stockoutPreventionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Safety Stock & Supplier Lead Time Optimization Matrix"
        subtitle="Optimize safety stock buffer units to achieve 99%+ stockout prevention during supplier freight delays."
      />

      <Card title="Safety Stock Optimization Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
