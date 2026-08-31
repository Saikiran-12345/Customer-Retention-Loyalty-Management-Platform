import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryLeadTimeService, CategoryLeadTimeItem } from '../../../services/productCategoryLeadTimeService';
import { Clock, Package, Truck } from 'lucide-react';

export const ProductCategoryLeadTimeView: React.FC = () => {
  const items = useMemo(() => productCategoryLeadTimeService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryLeadTimeItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'primarySupplierName',
      header: 'Primary Supplier Vendor',
      cell: (row: CategoryLeadTimeItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.primarySupplierName}</span>,
    },
    {
      key: 'averageLeadTimeDays',
      header: 'Supplier Lead Time',
      align: 'center' as const,
      cell: (row: CategoryLeadTimeItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.averageLeadTimeDays} days</span>,
    },
    {
      key: 'safetyStockBufferUnits',
      header: 'Safety Stock Buffer',
      align: 'right' as const,
      cell: (row: CategoryLeadTimeItem) => <span className="font-bold font-mono text-emerald-600">{row.safetyStockBufferUnits} units</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Supplier Lead Time & Safety Stock Matrix"
        subtitle="Audit supplier lead times, safety stock buffer quantities, and re-order cycle frequencies."
      />

      <Card title="Supplier Lead Time Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
