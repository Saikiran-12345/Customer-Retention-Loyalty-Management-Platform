import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryInventoryDepreciationService, CategoryDepreciationItem } from '../../../services/productCategoryInventoryDepreciationService';
import { formatCurrency } from '../../../utils/formatters';
import { Package, TrendingDown, DollarSign, AlertTriangle } from 'lucide-react';

export const ProductCategoryInventoryDepreciationView: React.FC = () => {
  const items = useMemo(() => productCategoryInventoryDepreciationService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryDepreciationItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'stockAgingBucket',
      header: 'Stock Aging Bucket',
      cell: (row: CategoryDepreciationItem) => <Badge variant="primary" size="sm">{row.stockAgingBucket}</Badge>,
    },
    {
      key: 'originalAssetValueUsd',
      header: 'Original Asset Cost',
      align: 'right' as const,
      cell: (row: CategoryDepreciationItem) => <span className="font-mono text-slate-500">{formatCurrency(row.originalAssetValueUsd)}</span>,
    },
    {
      key: 'depreciationAllowanceUsd',
      header: 'Depreciation Allowance',
      align: 'right' as const,
      cell: (row: CategoryDepreciationItem) => <span className="font-mono text-rose-600 font-bold">-{formatCurrency(row.depreciationAllowanceUsd)}</span>,
    },
    {
      key: 'netCarryingValueUsd',
      header: 'Net Carrying Asset Value',
      align: 'right' as const,
      cell: (row: CategoryDepreciationItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netCarryingValueUsd)}</span>,
    },
    {
      key: 'writeOffRiskRating',
      header: 'Write-Off Risk',
      align: 'right' as const,
      cell: (row: CategoryDepreciationItem) => (
        <Badge variant={row.writeOffRiskRating.includes('High') ? 'danger' : row.writeOffRiskRating.includes('Moderate') ? 'warning' : 'success'} size="sm">
          {row.writeOffRiskRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Warehouse Stock Aging & Category Depreciation Accounting Ledger"
        subtitle="Audit stock aging buckets (<30 to >180 days), depreciation allowance subtractions, and net carrying values."
      />

      <Card title="Category Inventory Depreciation Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
