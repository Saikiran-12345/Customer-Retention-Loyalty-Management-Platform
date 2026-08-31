import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryStockReorderVelocityService, CategoryReorderVelocityItem } from '../../../services/productCategoryStockReorderVelocityService';
import { formatCurrency } from '../../../utils/formatters';
import { Package, RefreshCw, DollarSign } from 'lucide-react';

export const ProductCategoryStockReorderVelocityView: React.FC = () => {
  const velocities = useMemo(() => productCategoryStockReorderVelocityService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryReorderVelocityItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'reorderOrdersPerYear',
      header: 'Reorder Frequency',
      align: 'center' as const,
      cell: (row: CategoryReorderVelocityItem) => <span className="font-bold font-mono text-indigo-600">{row.reorderOrdersPerYear} orders/yr</span>,
    },
    {
      key: 'avgPurchaseOrderValueUsd',
      header: 'Avg PO Value ($)',
      align: 'right' as const,
      cell: (row: CategoryReorderVelocityItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.avgPurchaseOrderValueUsd)}</span>,
    },
    {
      key: 'velocityRating',
      header: 'Purchase Order Velocity',
      align: 'right' as const,
      cell: (row: CategoryReorderVelocityItem) => (
        <Badge variant="success" size="sm">
          {row.velocityRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Stock Reorder Frequency & Velocity Matrix"
        subtitle="Audit annual purchase order frequencies, average purchase order dollar values, and stockout incidents."
      />

      <Card title="Stock Reorder Velocity Table">
        <Table columns={columns} data={velocities} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
