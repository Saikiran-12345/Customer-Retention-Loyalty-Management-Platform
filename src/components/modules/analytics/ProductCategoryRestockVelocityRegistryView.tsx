import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryRestockVelocityRegistryService, CategoryRestockVelocityRecord } from '../../../services/productCategoryRestockVelocityRegistryService';
import { formatCurrency } from '../../../utils/formatters';
import { Package, RefreshCw, DollarSign } from 'lucide-react';

export const ProductCategoryRestockVelocityRegistryView: React.FC = () => {
  const records = useMemo(() => productCategoryRestockVelocityRegistryService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategoryRestockVelocityRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'annualReordersCount',
      header: 'Annual Reorders Frequency',
      align: 'center' as const,
      cell: (row: CategoryRestockVelocityRecord) => <span className="font-bold font-mono text-indigo-600">{row.annualReordersCount} orders/yr</span>,
    },
    {
      key: 'avgPurchaseOrderValueUsd',
      header: 'Avg PO Value ($)',
      align: 'right' as const,
      cell: (row: CategoryRestockVelocityRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.avgPurchaseOrderValueUsd)}</span>,
    },
    {
      key: 'velocityStatus',
      header: 'Velocity Status',
      align: 'right' as const,
      cell: (row: CategoryRestockVelocityRecord) => (
        <Badge variant="success" size="sm">
          OPTIMAL VELOCITY
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Stock Reorder Frequency & Velocity Registry"
        subtitle="Audit annual purchase order frequencies and average purchase order dollar values."
      />

      <Card title="Restock Velocity Registry Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
